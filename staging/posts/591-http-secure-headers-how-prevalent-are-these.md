Recently Twitter added Public Key Pinning to their <a href="https://github.com/twitter/secureheaders">SecureHeaders</a> Ruby Gem. There are 8 security headers now.

I wanted check the prevalence of these secure HTTP headers amongst the top websites to get a sense of the awareness around these very efficient mechanisms to address a plethora of security related issues.

For reference, CSP is documented <a href="http://www.w3.org/TR/CSP2/">here</a>.

I checked most of the publicly available list of 2014 top 500 sites on the web from Fortune.com for this purpose and the stats for the 8 headers that SecureHeaders Ruby Gem covers is:

<table>
<tbody>
<tr>
<td width="97">CSP</td>
<td width="172">HTTP Strict Transport Security (HSTS)</td>
<td width="120">X-Frame-Options (XFO)</td>
<td width="97">X-XSS-Protection</td>
<td width="113">X-Content-Type-Options</td>
<td width="113">X-Download-Options</td>
<td width="210">X-Permitted-Cross-Domain-Policies</td>
<td width="162">Public Key Pinning</td>
</tr>
<tr>
<td width="97">2</td>
<td width="172">5</td>
<td width="120">81</td>
<td width="97">12</td>
<td width="113">26</td>
<td width="113">0</td>
<td width="210">1</td>
<td width="162">0</td>
</tr>
</tbody>
</table>

This is not a comprehensive test (and possibly not error free) but these numbers do point towards a possible lack of adoption for these gradually improving (and easy to use) security enforcement mechanisms.

Part reason for this may be the touch unreliability in the way browsers enforce these checks (for example X-Download-Options is supported only on Internet Explorer) but considering that these do not break anything if used sensibly (like CSP and Public key pinning’s report on settings) can be used to gradually improve the security stance of most websites without much effort.

Note: Tristan Waldear has created a Python-Flask package for the same headers and is hosted <a href="https://github.com/twaldear/flask-secure-headers">here</a>.
