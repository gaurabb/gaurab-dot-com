Error:   "*The type ‘&lt;name of the service class&gt;’, provided as the Service attribute value in the ServiceHost directive, or provided in the configuration element system.serviceModel/serviceHostingEnvironment/serviceActivations could not be found.*"

The above error was caused by my not providing the full path service name for the ***Service*** attribute of the ***ServiceHost***.

Code Snippet:

<a href="http://gbhat.wordpress.com/wp-content/uploads/2012/06/image.png"><img loading="lazy" style="border-bottom:0;border-left:0;display:inline;border-top:0;border-right:0;" title="image" border="0" alt="image" src="https://gbhat.wordpress.com/wp-content/uploads/2012/06/image_thumb.png?w=552&amp;h=28" width="552" height="28"></a>

The value for Service should follow the structure: namespace.class

<a href="http://gbhat.wordpress.com/wp-content/uploads/2012/06/image1.png"><img loading="lazy" style="border-bottom:0;border-left:0;display:inline;border-top:0;border-right:0;" title="image" border="0" alt="image" src="https://gbhat.wordpress.com/wp-content/uploads/2012/06/image_thumb1.png?w=398&amp;h=57" width="398" height="57"></a>
