"""Reconcile the saved WordPress snapshot and report media without fetching it.

Run from any directory: python3 migration/audit-posts.py
"""
import csv
import json
import re
from collections import Counter, defaultdict
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / 'staging/src/data'
OUT = ROOT / 'migration/inventory'
posts = json.loads((DATA / 'wordpress-posts.json').read_text())
with (OUT / 'content-urls.csv').open(newline='') as stream:
    inventory = list(csv.DictReader(stream))
with (OUT / 'media.csv').open(newline='') as stream:
    attachments = list(csv.DictReader(stream))
expected = {int(row['id']): row for row in inventory if row['kind'] == 'post'}
actual = {post['id']: post for post in posts}
assert len(posts) == len(actual) == len(expected) == 86
assert actual.keys() == expected.keys(), 'Missing or unexpected post IDs'
for post in posts:
    original = expected[post['id']]
    assert post['link'] == original['link']
    assert urlsplit(post['link']).path == original['path']
    assert post['date'] == original['date']
    assert post['title'] == original['title']
    assert post['content'].strip() and post['status'] == 'publish'

media = defaultdict(lambda: {'post_ids': set(), 'usages': set()})
issues = defaultdict(set)
counts = Counter()
media_extension = re.compile(r'\.(?:jpe?g|png|gif|webp|svg|avif|ico|pdf|mp[34]|m4[av]|wav|ogg|webm|mov|zip|docx?|pptx?)(?:$|[?#])', re.I)


def record(url, post_id, usage):
    if not url:
        return
    media[url]['post_ids'].add(post_id)
    media[url]['usages'].add(usage)
    if url.startswith('http:'):
        issues['http_media_references'].add(post_id)


class MediaParser(HTMLParser):
    def __init__(self, post_id):
        super().__init__(convert_charrefs=True)
        self.post_id = post_id

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        counts[tag] += 1
        if tag in ('iframe', 'table', 'pre', 'font', 'h1', 'script', 'object', 'embed'):
            issues[tag].add(self.post_id)
        if tag == 'img' and not (attrs.get('alt') or '').strip():
            issues['images_without_descriptive_alt'].add(self.post_id)
        for key, value in attrs.items():
            if not value:
                continue
            if key.startswith('on') or value.lower().startswith('javascript:'):
                issues['active_inline_markup'].add(self.post_id)
            if key in ('src', 'poster', 'data-src', 'data-original'):
                record(value, self.post_id, tag + ':' + key)
            elif key in ('srcset', 'data-srcset'):
                for candidate in value.split(','):
                    if candidate.strip():
                        record(candidate.strip().split()[0], self.post_id, tag + ':' + key)
            elif key == 'href' and ('/wp-content/uploads/' in value or media_extension.search(value)):
                record(value, self.post_id, tag + ':href')
            elif key == 'style':
                for match in re.finditer(r'url\([\s\x22\x27]*([^\x22\x27)]+)', value):
                    record(match[1].strip(), self.post_id, 'style:url')


attachment_by_id = {int(row['id']): row for row in attachments}
for post in posts:
    MediaParser(post['id']).feed(post['content'])
    if re.search(r'\[/?(?:caption|gallery|code|sourcecode|youtube|video|audio|embed|gist)\b', post['content'], re.I):
        issues['unexpanded_shortcodes'].add(post['id'])
    if post['featured_media']:
        attachment = attachment_by_id.get(post['featured_media'])
        if attachment and attachment['source_url']:
            record(attachment['source_url'], post['id'], 'featured_media')
        else:
            issues['featured_media_without_source_url'].add(post['id'])

with (OUT / 'post-media-references.csv').open('w', newline='') as stream:
    writer = csv.writer(stream)
    writer.writerow(['url', 'host', 'post_ids', 'usages', 'inventory_attachment_ids'])
    for url, entry in sorted(media.items()):
        attachment_ids = [row['id'] for row in attachments if row['source_url'] == url]
        writer.writerow([url, urlsplit(url).netloc, ';'.join(map(str, sorted(entry['post_ids']))),
                         ';'.join(sorted(entry['usages'])), ';'.join(attachment_ids)])

report = {
    'source_site_id': 23997990,
    'source_method': 'Connected WordPress posts list (86 posts, one page) and individual posts get (context=view)',
    'retrieved_on': '2026-12-16',
    'post_count': len(posts),
    'inaccessible_posts': [],
    'inventory_mismatches': [],
    'date_range': [min(p['date'] for p in posts), max(p['date'] for p in posts)],
    'unique_media_and_embed_urls': len(media),
    'media_url_hosts': dict(sorted(Counter(urlsplit(url).netloc for url in media).items())),
    'http_media_url_count': sum(url.startswith('http:') for url in media),
    'image_element_count': counts['img'],
    'format_review_post_ids': {key: sorted(value) for key, value in sorted(issues.items())},
    'external_media_availability_checked': False,
}
(OUT / 'post-content-audit.json').write_text(json.dumps(report, indent=2) + '\n')
print(json.dumps(report, indent=2))
