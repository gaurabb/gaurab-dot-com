Many ways to do it and here is one:

1.  Create a Linked Server in the SQL Server that corresponds to the excel file.

1.  The properties assigned to the Linked Server:

<a href="http://gbhat.wordpress.com/wp-content/uploads/2012/10/image.png"><img loading="lazy" style="border-bottom:0;border-left:0;display:inline;border-top:0;border-right:0;" title="image" border="0" alt="image" src="https://gbhat.wordpress.com/wp-content/uploads/2012/10/image_thumb.png?w=244&amp;h=142" width="244" height="142"></a>

2\. Enable adhoc distributed queries (be careful with this! It has security implications!)

3\. SELECT \* INTO \[Table\_Name\] FROM EXCELDATA…\[Sheet1$\]
