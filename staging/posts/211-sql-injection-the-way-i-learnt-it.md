I am writing some T-SQL code for one of the assignments and am told to watch out for SQL injection as a possible attack vector.  
So I took a look around to see what it is and how it really works from a very high level. A good resource to start with SQL Injection (for that matter any attack) is the <a href="http://www.owasp.org/index.php/SQL_Injection">OWASP</a>.  
To try hands on with how dynamic SQL executed using the <a href="http://msdn.microsoft.com/en-us/library/ms188332.aspx">Execute</a> statement,  I created a dummy Database in my local SQL Server instance and created some tables on it. For the purpose of this write up, I will only use one of the tables in the DB that I call “ZipCodes”. There are three dummy records in the table and here is the snapshot:  
<a href="http://lh5.ggpht.com/_RfqYZrifTSE/S7Q32Gr0GCI/AAAAAAAAAuY/NF3mIRBJxf4/s1600-h/image%5B3%5D.png"><img loading="lazy" alt="image" border="0" height="140" src="https://i0.wp.com/lh3.ggpht.com/_RfqYZrifTSE/S7Q33LKO_jI/AAAAAAAAAuc/aA8aqsY-MuA/image_thumb%5B1%5D.png" title="image" width="383"></a>  
I created a Stored procedure to get me the record count from this table. Here is the code:  
<a href="http://lh6.ggpht.com/_RfqYZrifTSE/S7Q33xWuvCI/AAAAAAAAAug/xO9Sv4uTBUQ/s1600-h/image%5B7%5D.png"><img loading="lazy" alt="image" border="0" height="223" src="https://i0.wp.com/lh4.ggpht.com/_RfqYZrifTSE/S7Q347-Yj0I/AAAAAAAAAuk/a74WJXVrZe4/image_thumb%5B3%5D.png" title="image" width="339"></a>

As you see I do not do anything fancy. The Stored procedure takes some parameters and then constructs a sql statement, @SQL which is then executed.  
I execute the stored procedure using the following statement to confirm that the procedure is working just fine:  
<a href="http://lh5.ggpht.com/_RfqYZrifTSE/S7Q35kvayfI/AAAAAAAAAuo/nOCa21EGPDk/s1600-h/image%5B11%5D.png"><img loading="lazy" alt="image" border="0" height="54" src="https://i0.wp.com/lh4.ggpht.com/_RfqYZrifTSE/S7Q36bXS-5I/AAAAAAAAAus/--92Yhy37mc/image_thumb%5B5%5D.png" title="image" width="410"></a>  
To check whether the stored procedure is validating the input parameters, I inserted the following value as part of  in execute statement:

<table border="0" cellpadding="2" cellspacing="0" style="width:400px;">
<tbody>
<tr>
<td valign="top" width="400"><span style="color:blue;">Exec [dbo].[StoredProcedureToCheckForSQLInjection] ””, ‘ABC’, 123, ‘ZipCodes’`</span></td>
</tr>
</tbody>
</table>

Well that irritated my SQL Server and the Stored procedure cried out the following error:  
<a href="http://lh3.ggpht.com/_RfqYZrifTSE/S7Q36ysnGkI/AAAAAAAAAuw/bxpLaeWPktU/s1600-h/image%5B15%5D.png"><img loading="lazy" alt="image" border="0" height="63" src="https://i0.wp.com/lh6.ggpht.com/_RfqYZrifTSE/S7Q372g6R3I/AAAAAAAAAu0/kAePwbMTGPA/image_thumb%5B7%5D.png" title="image" width="400"></a>  
Look at the query that the SP tried to execute (that’s why I used the Print statement in the stored procedure code).  
Ok I am on the right track and this procedure is a possible candidate of an injection attacks. I as an attacker will know this looking at the result above which shows that:  
1\. The Stored procedure is NOT validating the inputs.  
2\. The stored procedure is doing something by concatenation (Remember that I as an attacker will not have access to the SP code and hence it will be an analysis of the result/error above that will give me these details.)  
That’s good news. So can I get all the records in this table? Lets check out using a crafted input that looks like the one below:  
<a href="http://lh4.ggpht.com/_RfqYZrifTSE/S7Q38huhWjI/AAAAAAAAAu4/v7tp5xJgfZs/s1600-h/image%5B20%5D.png"><img loading="lazy" alt="image" border="0" height="59" src="https://i0.wp.com/lh4.ggpht.com/_RfqYZrifTSE/S7Q39IJ3_zI/AAAAAAAAAu8/GrJ4hKDAyaQ/image_thumb%5B10%5D.png" title="image" width="393"></a>  
Once this query is run, the result that is thrown back is below:  
<a href="http://lh3.ggpht.com/_RfqYZrifTSE/S7Q393M_8hI/AAAAAAAAAvA/iCnVgzZxL94/s1600-h/image%5B24%5D.png"><img loading="lazy" alt="image" border="0" height="107" src="https://i0.wp.com/lh5.ggpht.com/_RfqYZrifTSE/S7Q3-pZyojI/AAAAAAAAAvE/WZpeWPkzs3U/image_thumb%5B12%5D.png" title="image" width="389"></a>

Well that is not what the SP is supposed to do.  
Lets check the query that the SP executed to get to the result above:  
<a href="http://lh4.ggpht.com/_RfqYZrifTSE/S7Q3_QoeSNI/AAAAAAAAAvI/FhCBD_F4Z0I/s1600-h/image%5B30%5D.png"><img loading="lazy" alt="image" border="0" height="18" src="https://i0.wp.com/lh5.ggpht.com/_RfqYZrifTSE/S7Q4ACnUnPI/AAAAAAAAAvM/E0JQ6B84E7I/image_thumb%5B16%5D.png" title="image" width="405"></a>  
This is a very very very simple scenario and hopefully all the smart developers out there are not writing code like this in there Stored Procedures. But since I just started and it took me a while to get my query going, I thought of putting this here for reference.  
I will comeback to this with more tricky cases. Till then its Happy Learning to me!!
