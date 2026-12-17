If you are writing Stored Procedures in SQL Server and your code got through a security code review, the chances are bright that you heard the terms “dynamic sql”, “sp\_executesql” in the context of SQL Injection.  
I found the details of what sp\_executesql does in MSDN <a href="http://msdn.microsoft.com/en-us/library/ms188001.aspx">here</a>. The msdn article starts with a Security note that reads “Run time-compiled Transact-SQL statements can expose applications to malicious attacks, such as <a href="http://msdn.microsoft.com/en-us/library/ms161953.aspx"><span style="color:blue;">SQL injection</span></a>.”  
This procedure, if used correctly, can help mitigate SQL Injection attacks to an extent.  
From SQL Server books online, the syntax of sp\_executesql looks like:  
sp\_executesql \[ @statement = \] statement  
\[  
    { , \[ @params = \] N’@parameter\_name data\_type \[ OUT | OUTPUT \]\[ ,…n \]’ }  
     { , \[ @param1 = \] ‘value1’ \[ ,…n \] }  
\]  
This method is useful ONLY when you use parameterization correctly and also that this method is no different from dynamic SQL if used with string concatenation. I wrote a quick set of code snippet (copied below) to check this:  
<a href="http://lh6.ggpht.com/_RfqYZrifTSE/S7bMFKxf2bI/AAAAAAAAAvQ/uM7YlWLwiQ8/s1600-h/image%5B7%5D.png"><img loading="lazy" alt="image" border="0" height="266" src="https://i0.wp.com/lh3.ggpht.com/_RfqYZrifTSE/S7bMGPSA6FI/AAAAAAAAAvU/92N9enUy2U4/image_thumb%5B3%5D.png" title="image" width="400"></a>  
The table I used is detailed in my blog entry <a href="http://gaurabb.blogspot.com/2010/03/sql-injection-way-i-learnt-it.html">here</a>. As you can see a well crafted SQL query in the input can still get me the details not meant to be shown.  
This can be avoided if I use a properly parameterized implementation of sp\_executesql, detailed below.  
<a href="http://lh6.ggpht.com/_RfqYZrifTSE/S7bMHPKPbiI/AAAAAAAAAvY/Acoo_FGugPo/s1600-h/image%5B6%5D.png"><img loading="lazy" alt="image" border="0" height="272" src="https://i0.wp.com/lh4.ggpht.com/_RfqYZrifTSE/S7bMH0PqkbI/AAAAAAAAAvc/MGYNXbk3UOg/image_thumb%5B2%5D.png" title="image" width="399"></a>   
As you can see when parameterization is used correctly even a crafted value cannot be used to manipulate the results returned by the query.  
So use SP\_EXECUTESQL does help mitigate the SQL Injection attacks only if parameterization is used properly.  
I am trying to understand the internal workings of sp\_executesql, for now \[:)\]!
