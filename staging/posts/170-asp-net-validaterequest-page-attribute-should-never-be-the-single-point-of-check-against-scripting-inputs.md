ValidateRequest is a good feature that ASP.Net provides to help developers to code well to protect their applications against the menace of the all prevalent web application security issue – XSS.

ValidateRequest is a page attribute that is intended to get or set a value that determines whether ASP.NET examines input from the browser for dangerous values. If that is enabled and the input in the browser contains any “dangerous” tags – ones that can be used to execute scripts/write code that the browser will execute then an error is generated: <a href="http://lh5.ggpht.com/-MiF8QIb64G8/TwhPsABs_wI/AAAAAAAAAD8/FFtURh-M_kY/s1600-h/clip_image002%25255B3%25255D.jpg"><img loading="lazy" title="clip_image002" border="0" alt="clip_image002" src="https://i0.wp.com/lh3.ggpht.com/-9NO_JjJZUCo/TwhPs23H_iI/AAAAAAAAAEA/wurAabvWNRI/clip_image002_thumb.jpg" width="244" height="16"></a>

The above error is generated when the url contains the script segment as a query string parameter. The query string looks something like this for test purpose:

<asp:MenuItem NavigateUrl="~/About.aspx?h=123&y=alert(‘sp@wned’);” Text=”About”/>

So I just wanted to check the extent of usability of validateRequest. In the “About.aspx” page, I have a script snippet that parses the url and evaluates the querystring parameters to arrange the display of the page. If I want to bypass the validateRequest limitation imposed, I need to make my querystring parameter free of any script tags. Considering that the script code in my page uses a java script Eval, I changed the query string parameter as below and validateRequest did not complain:

<a href="http://lh6.ggpht.com/-VtjlIvwH4lI/TwhPtcxgqvI/AAAAAAAAAEI/5x5G0G-HqzY/s1600-h/clip_image004%25255B3%25255D.jpg"><img loading="lazy" title="clip_image004" border="0" alt="clip_image004" src="https://i0.wp.com/lh5.ggpht.com/-cDWp2LnqVRM/TwhPtzZRhsI/AAAAAAAAAEQ/8QyXxL637zs/clip_image004_thumb.jpg" width="220" height="244"></a>

So it is not a very good idea to put too much trust on validateRequest to do the magic of input validation for an application. It can be easily and effectively bypassed.
