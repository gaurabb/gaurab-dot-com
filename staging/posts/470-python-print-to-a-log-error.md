**Issue**:

While writing a script below to a log file:

<table cellspacing="0" cellpadding="0" border="1">
<tbody>
<tr>
<td valign="top" width="616">
<p>with open(‘testfile.txt’, ‘wt’) as f:</p>
<p>print(‘Hello to the logs’, file=f)</p>
<p>with open(‘testfile.txt’, ‘rt’) as f:</p>
<p>for line in f:</p>
<p>print(‘This is what we printed to the log file : ‘ + line)</p>
</td>
</tr>
</tbody>
</table>

I was repeatedly getting the following error:

<table cellspacing="0" cellpadding="0" border="1">
<tbody>
<tr>
<td valign="top" width="616">
<p>D:\Python\Scripts&gt;python printtofile.py</p>
<p>File "printtofile.py", line 6</p>
<p>print(‘Hello to the logs’, file=f)</p>
<p>^</p>
<p>SyntaxError: invalid syntax</p>
</td>
</tr>
</tbody>
</table>

**Resolution**:

Source: <a href="http://docs.python.org/2/library/functions.html#print">http://docs.python.org/2/library/functions.html#print</a>

<table cellspacing="0" cellpadding="0" border="1">
<tbody>
<tr>
<td valign="top" width="616">
<p>from __future__ import print_function</p>
<p>with open(‘testfile.txt’, ‘wt’) as f:</p>
<p>print(‘Hello to the logs’, file=f)</p>
<p>with open(‘testfile.txt’, ‘rt’) as f:</p>
<p>for line in f:</p>
<p>print(‘This is what we printed to the log file : ‘ + line)</p>
</td>
</tr>
</tbody>
</table>
