For the Umpteenth number of time, I spent &gt;2 hours to figure out a way to drag my custom format in an incremental way across excel rows.

Here is the user case:

I have an excel spreadsheet that contains columns that look like below:

<a href="https://gbhat.wordpress.com/wp-content/uploads/2015/05/excelblog-pic-1.png"><img data-attachment-id="582" data-permalink="https://gaurabb.com/2015/05/22/drag-microsoft-office-excel-conditional-format/excelblog-pic-1/" data-orig-file="https://gbhat.wordpress.com/wp-content/uploads/2015/05/excelblog-pic-1.png" data-orig-size="453,150" data-comments-opened="1" data-image-title="ExcelBlog-Pic-1" data-image-description="" data-image-caption="" data-large-file="https://gbhat.wordpress.com/wp-content/uploads/2015/05/excelblog-pic-1.png?w=453" loading="lazy" class="alignnone size-medium wp-image-582" src="https://gbhat.wordpress.com/wp-content/uploads/2015/05/excelblog-pic-1.png?w=300&amp;h=99" alt="ExcelBlog-Pic-1" width="300" height="99" srcset="https://gbhat.wordpress.com/wp-content/uploads/2015/05/excelblog-pic-1.png?w=300 300w, https://gbhat.wordpress.com/wp-content/uploads/2015/05/excelblog-pic-1.png?w=150 150w, https://gbhat.wordpress.com/wp-content/uploads/2015/05/excelblog-pic-1.png 453w" sizes="auto, (max-width: 300px) 100vw, 300px"></a>

The custom format that I needed was:

1\) Fill Green if value in the cells in B, C, and D is greater than or equal to the value in the cell A for that row.

2\) Fill Yellow if value in the cells in B, C, and D is less than the value in the cell A for that row.

**Exact Requirement**: I want to create the formatting for the cells in one row, drag it down and expect Excel to do the incremental adjustments to the cell values as needed.

By default when I create the formula using the “Conditional Formatting” option it creates something like this:

<a href="https://gbhat.wordpress.com/wp-content/uploads/2015/05/excelblog-pic-2.png"><img data-attachment-id="583" data-permalink="https://gaurabb.com/2015/05/22/drag-microsoft-office-excel-conditional-format/excelblog-pic-2/" data-orig-file="https://gbhat.wordpress.com/wp-content/uploads/2015/05/excelblog-pic-2.png" data-orig-size="765,213" data-comments-opened="1" data-image-title="ExcelBlog-Pic-2" data-image-description="" data-image-caption="" data-large-file="https://gbhat.wordpress.com/wp-content/uploads/2015/05/excelblog-pic-2.png?w=765" loading="lazy" class="alignnone size-medium wp-image-583" src="https://gbhat.wordpress.com/wp-content/uploads/2015/05/excelblog-pic-2.png?w=300&amp;h=84" alt="ExcelBlog-Pic-2" width="300" height="84" srcset="https://gbhat.wordpress.com/wp-content/uploads/2015/05/excelblog-pic-2.png?w=300 300w, https://gbhat.wordpress.com/wp-content/uploads/2015/05/excelblog-pic-2.png?w=600 600w, https://gbhat.wordpress.com/wp-content/uploads/2015/05/excelblog-pic-2.png?w=150 150w" sizes="auto, (max-width: 300px) 100vw, 300px"></a>

If I “Format Paint” other cells then the “Cell Vale &lt; $C$1” remains static. I wanted it to change based on the row it is on.

Fix was simple (I think other better ways too!):

1\) In the formula remove the $ from the “Cell Value…” for the value that needs to reflect the changes. When I updated the formula like below I was able to format paint it over other cells:

<a href="https://gbhat.wordpress.com/wp-content/uploads/2015/05/excelblog-pic-3.png"><img data-attachment-id="584" data-permalink="https://gaurabb.com/2015/05/22/drag-microsoft-office-excel-conditional-format/excelblog-pic-3/" data-orig-file="https://gbhat.wordpress.com/wp-content/uploads/2015/05/excelblog-pic-3.png" data-orig-size="752,199" data-comments-opened="1" data-image-title="ExcelBlog-Pic-3" data-image-description="" data-image-caption="" data-large-file="https://gbhat.wordpress.com/wp-content/uploads/2015/05/excelblog-pic-3.png?w=752" loading="lazy" class="alignnone size-medium wp-image-584" src="https://gbhat.wordpress.com/wp-content/uploads/2015/05/excelblog-pic-3.png?w=300&amp;h=79" alt="ExcelBlog-Pic-3" width="300" height="79" srcset="https://gbhat.wordpress.com/wp-content/uploads/2015/05/excelblog-pic-3.png?w=300 300w, https://gbhat.wordpress.com/wp-content/uploads/2015/05/excelblog-pic-3.png?w=600 600w, https://gbhat.wordpress.com/wp-content/uploads/2015/05/excelblog-pic-3.png?w=150 150w" sizes="auto, (max-width: 300px) 100vw, 300px"></a>

In retrospect, that was simple…
