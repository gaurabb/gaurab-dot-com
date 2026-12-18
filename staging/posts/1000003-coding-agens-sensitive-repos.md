If an engineering lead asked me to turn on coding agents across our most sensitive repositories, I wouldn’t start by asking which model they wanted to use. I’d ask:

> What could the agent do that we couldn’t afford to discover at code review?

A pull request is a reasonable place to catch a bad code change. It’s too late to prevent an agent from reading a production credential, touching a shared environment, or changing something outside the repository. That difference would determine what I approve.

## What I’d say yes to

I’d start with one team, one repository and a narrow set of tasks: test coverage, documentation, and small fixes that don’t change security-sensitive behaviour. The agent can edit an isolated copy and propose a pull request. It doesn’t get production credentials, deployment permissions, or write access to systems the task doesn’t need. **A feature branch on its own doesn’t provide that isolation.**

I’d accept that an agent will sometimes produce a bad diff in that setup. A bad diff in an isolated workspace is a review cost. A change to who can access customer data is a different decision.

## Where I’d keep a human in the loop

An agent can help prepare a change to authentication, permissions, or a deployment workflow. I wouldn’t treat that as permission to deploy it. A named human owner should review the change, and **that review needs to cover the revision that actually goes in**. If the agent changes the diff after approval, the old approval shouldn’t carry the decision on its own.

Take a PR that starts as a routine error-message change. A later commit also alters an access check. The whole PR might still look small. The person who approved the first version hasn’t approved the second. I’d want the repository rules to enforce that distinction rather than relying on the reviewer to spot a new commit in Slack.

## What would make me widen the rollout

I’d ask the team to show me three things with a real workflow in a disposable copy:

1. A normal edit goes through, and a representative out-of-scope action is stopped before it takes effect.
2. A later code change triggers the review requirement we intended.
3. Someone who didn’t run the session can tell which change was proposed, which revision was reviewed, and what the available records don’t show.

For the technical walkthrough, see [Your Coding Agent Did More Than You Asked](https://secuarden.ai/blog/coding-agent-did-more-than-you-asked/) on Secuarden. It explains what each control can catch and where its coverage stops.

If those checks work and the team can show the workflow is saving time without shifting the work onto reviewers, I’d expand the tasks or add another repository. I wouldn’t expand both at once. Otherwise, the next time something goes wrong, it’s harder to tell which assumption failed.

If we discover a path around a boundary we relied on, or can’t establish what happened after a material unexpected action, I’d pause that workflow on the affected repositories. The team can keep using agents in lower-risk workspaces while we fix the gap and rerun the test.

The investment order matters here. **I’d fund isolation and reliable review rules before buying another dashboard.** Better records help me explain what happened. They don’t make an action safe to delegate in the first place.
