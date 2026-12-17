This error is returned when trying to create a S3 bucket using the **location** parameter and the value passed is not valid.

<pre class="brush: xml; notranslate">&lt;?xml version="1.0" encoding="UTF-8"?&gt;
&lt;Error&gt;
&lt;Code&gt;InvalidLocationConstraint&lt;/Code&gt;
&lt;Message&gt;The specified location-constraint is not valid&lt;/Message&gt;
&lt;LocationConstraint&gt;Default&lt;/LocationConstraint&gt;
&lt;RequestId&gt;E1BDC3B868D40B32&lt;/RequestId&gt;
&lt;HostId&gt;
t47dkcB6eVf0GW9mEtpECy3x6V6JFaJ8MeWhNynwVwMhJZ4yS9lwEXeQRP2wgz0OZq0X0NuM5oo=
&lt;/HostId&gt;
&lt;/Error&gt;
</pre>

The valid list of locations as documented <a href="http://docs.aws.amazon.com/AmazonS3/latest/API/RESTBucketGETlocation.html">here</a> is below:

Valid Values:

-   us-west-1
-   us-west-2
-   EU or eu-west-1
-   eu-central-1
-   ap-south-1
-   ap-southeast-1
-   ap-southeast-2
-   ap-northeast-1
-   ap-northeast-2
-   sa-east-1
-   empty string (for the US East (N. Virginia) region)
-   us-east-2
