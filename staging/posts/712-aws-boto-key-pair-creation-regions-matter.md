I was trying to create an EC2 key-pair using AWS Python SDK’s (Boto) <a href="http://boto.cloudhackers.com/en/latest/ref/ec2.html"><strong>create_key_pair()</strong> </a> method, something like:

<pre class="lang-py prettyprint prettyprinted"><code><span class="pln">key_name </span><span class="pun">=</span> <span class="str">'BlockChainEC2InstanceKeyPair-1'</span>    
<span class="kwd">def</span><span class="pln"> create_new_key_pair</span><span class="pun">(</span><span class="pln">key_name</span><span class="pun">):</span><span class="pln">
    newKey </span><span class="pun">=</span><span class="pln"> objEC2</span><span class="pun">.</span><span class="pln">create_key_pair</span><span class="pun">(</span><span class="pln">key_name</span><span class="pun">)</span><span class="pln">
    newKey</span><span class="pun">.</span><span class="pln">save</span><span class="pun">(</span><span class="pln">dir_to_save_new_key</span><span class="pun">)</span></code></pre>

The keys are created as expected because I was able to fetch the keys using Boto’s **get\_all\_key\_pairs()** method like below:

<pre class="lang-py prettyprint prettyprinted"><code><span class="kwd">def</span><span class="pln"> get_all_keypairs</span><span class="pun">():</span>
    <span class="kwd">try</span><span class="pun">:</span><span class="pln">
         key</span><span class="pun">=</span><span class="pln"> objEC2</span><span class="pun">.</span><span class="pln">get_all_key_pairs</span><span class="pun">()</span>
    <span class="kwd">except</span><span class="pun">:</span>
        <span class="kwd">raise</span></code></pre>

The **get\_all\_key\_pairs()** method returns the result like below showing that the key pair exists:

<pre class="lang-py prettyprint prettyprinted"><code><span class="pun">&lt;</span><span class="typ">DescribeKeyPairsResponse</span><span class="pln"> xmlns</span><span class="pun">=</span><span class="str">"http://ec2.amazonaws.com/doc/2014-10-01/"</span><span class="pun">&gt;</span>
    <span class="pun">&lt;</span><span class="pln">requestId</span><span class="pun">&gt;</span><span class="lit">8d3faa7d</span><span class="pun">-</span><span class="lit">70c2</span><span class="pun">-</span><span class="lit">4b7c</span><span class="pun">-</span><span class="pln">ad18</span><span class="pun">-</span><span class="lit">810f23230c22</span><span class="pun">&lt;/</span><span class="pln">requestId</span><span class="pun">&gt;</span>
    <span class="pun">&lt;</span><span class="pln">keySet</span><span class="pun">&gt;</span>
        <span class="pun">&lt;</span><span class="pln">item</span><span class="pun">&gt;</span>
            <span class="pun">&lt;</span><span class="pln">keyName</span><span class="pun">&gt;</span><span class="typ">BlockChainEC2InstanceKeyPair</span><span class="pun">-</span><span class="lit">1</span><span class="pun">&lt;/</span><span class="pln">keyName</span><span class="pun">&gt;</span>
            <span class="pun">&lt;</span><span class="pln">keyFingerprint</span><span class="pun">&gt;</span><span class="lit">30</span><span class="pun">:</span><span class="lit">51</span><span class="pun">:</span><span class="pln">d4</span><span class="pun">:</span><span class="lit">19</span><span class="pun">:</span><span class="pln">a5</span><span class="pun">:</span><span class="pln">ba</span><span class="pun">:</span><span class="lit">11</span><span class="pun">:</span><span class="pln">dc</span><span class="pun">:</span><span class="lit">7e</span><span class="pun">:</span><span class="lit">9d</span><span class="pun">:</span><span class="pln">ca</span><span class="pun">:</span><span class="lit">49</span><span class="pun">:</span><span class="lit">10</span><span class="pun">:</span><span class="lit">01</span><span class="pun">:</span><span class="lit">30</span><span class="pun">:</span><span class="lit">34</span><span class="pun">:</span><span class="pln">b5</span><span class="pun">:</span><span class="lit">7e</span><span class="pun">:</span><span class="lit">9b</span><span class="pun">:</span><span class="lit">8a</span><span class="pun">&lt;/</span><span class="pln">keyFingerprint</span><span class="pun">&gt;</span>
        <span class="pun">&lt;/</span><span class="pln">item</span><span class="pun">&gt;</span>
        <span class="pun">&lt;</span><span class="pln">item</span><span class="pun">&gt;</span>
            <span class="pun">&lt;</span><span class="pln">keyName</span><span class="pun">&gt;</span><span class="typ">BlockChainEC2InstanceKeyPair</span><span class="pun">-</span><span class="lit">1.pem</span><span class="pun">&lt;/</span><span class="pln">keyName</span><span class="pun">&gt;</span>
            <span class="pun">&lt;</span><span class="pln">keyFingerprint</span><span class="pun">&gt;</span><span class="lit">18</span><span class="pun">:</span><span class="lit">7e</span><span class="pun">:</span><span class="pln">ba</span><span class="pun">:</span><span class="lit">2c</span><span class="pun">:</span><span class="lit">44</span><span class="pun">:</span><span class="lit">67</span><span class="pun">:</span><span class="lit">44</span><span class="pun">:</span><span class="pln">a7</span><span class="pun">:</span><span class="lit">06</span><span class="pun">:</span><span class="pln">c4</span><span class="pun">:</span><span class="lit">68</span><span class="pun">:</span><span class="lit">3a</span><span class="pun">:</span><span class="lit">47</span><span class="pun">:</span><span class="lit">00</span><span class="pun">:</span><span class="lit">88</span><span class="pun">:</span><span class="lit">8f</span><span class="pun">:</span><span class="lit">31</span><span class="pun">:</span><span class="lit">98</span><span class="pun">:</span><span class="lit">27</span><span class="pun">:</span><span class="pln">e6</span><span class="pun">&lt;/</span><span class="pln">keyFingerprint</span><span class="pun">&gt;</span>
        <span class="pun">&lt;/</span><span class="pln">item</span><span class="pun">&gt;</span>
    <span class="pun">&lt;/</span><span class="pln">keySet</span><span class="pun">&gt;</span>
<span class="pun">&lt;/</span><span class="typ">DescribeKeyPairsResponse</span><span class="pun">&gt;</span></code></pre>

The problem was that when I logged onto my AWS console of the same account whose access keys I used to create the key pairs – I don’t get to see the newly created keys.

I posted this question to the ever helpful folks at Stack Overflow (<a href="http://stackoverflow.com/questions/40034228/aws-sdk-for-python-boto-keypair-creation-confusion/40035301#comment67384621_40035301">here</a>).

Based on the response I realized that Boto was creating the keys in its default configured region of US East while I was defaulting to US West when I log in to the AWS console.  I was able to view the newly created keys when I changed the region in my AWS console \[EC2 >> Key Pairs\].

The fix was to add the following code snippet to the **boto.cfg** file:

<pre class="lang-py prettyprint prettyprinted">[Boto]
ec2_region_name = us-west-2</pre>
