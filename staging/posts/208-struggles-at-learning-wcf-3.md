I am using the book”Windows Communication Foundation Unleashed” by Craig McMurtry; Marc Mercuri; Nigel Watling; Matt Winkler to learn the intricacies of WCF.  
I am really struggling with the configuration settings and get errors almost at every steps (even when blindly following the instructions in the book!). Listing some of the errors here for my reference.  
I am trying to host my service on IIS 7  
Error:  
*No protocol binding matches the given address ‘<a href="http://localhost:8000/XXXXX&amp;#8217" rel="nofollow">http://localhost:8000/XXXXX&amp;#8217</a>;. Protocol bindings are configured at the Site level in IIS or WAS configuration.*  
Resolution:  
In the Web.config file, empty the endpoint address. While I had the following setting the above error was thrown:L  
:::  
&lt;endpoint contract="MyContractName"  
                 binding=”basicHttpBinding”                 bindingConfiguration=”bindingSettings”  
address=”<a href="http://localhost:8000/X">http://localhost:8000/X</a>XXXX” /&gt;  
:::  
  
*I made the change below for the service to be hosted successfully:*  
:::  
&lt;endpoint contract="MyContractName"  
                 binding=”basicHttpBinding”                 bindingConfiguration=”bindingSettings”  
address=**””**/&gt;  
:::
