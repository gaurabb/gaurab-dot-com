I was recently looking into a <a href="http://www.webopedia.com/TERM/P/PUP.html">PUP&nbsp;</a> that seems to get installed  with a freeware called Emotiplus that allows users to use fancy emoticons in Skype.

While nothing too bad beyond unwanted requests to dozens of contacts as well as unwanted add-on installation was observed in my test lab, I did see a stream of callbacks to a host: **windowpromo.azurewebsites.net**

<img data-attachment-id="653" data-permalink="https://gaurabb.com/2016/02/11/windows-pup-creating-a-custom-clamav-signature-for-windowpromo-exe/req/" data-orig-file="https://gbhat.wordpress.com/wp-content/uploads/2016/02/req.png" data-orig-size="584,101" data-comments-opened="1" data-image-title="Req" data-image-description="" data-image-caption="" data-large-file="https://gbhat.wordpress.com/wp-content/uploads/2016/02/req.png?w=584" loading="lazy" class="alignnone size-full wp-image-653" src="https://gbhat.wordpress.com/wp-content/uploads/2016/02/req.png?w=1100" alt="Req" srcset="https://gbhat.wordpress.com/wp-content/uploads/2016/02/req.png 584w, https://gbhat.wordpress.com/wp-content/uploads/2016/02/req.png?w=150&amp;h=26 150w, https://gbhat.wordpress.com/wp-content/uploads/2016/02/req.png?w=300&amp;h=52 300w" sizes="(max-width: 584px) 100vw, 584px">

The response looked like the screenshot below:

<img data-attachment-id="656" data-permalink="https://gaurabb.com/2016/02/11/windows-pup-creating-a-custom-clamav-signature-for-windowpromo-exe/res/" data-orig-file="https://gbhat.wordpress.com/wp-content/uploads/2016/02/res.png" data-orig-size="847,222" data-comments-opened="1" data-image-title="Res" data-image-description="" data-image-caption="" data-large-file="https://gbhat.wordpress.com/wp-content/uploads/2016/02/res.png?w=847" loading="lazy" class="alignnone size-full wp-image-656" src="https://gbhat.wordpress.com/wp-content/uploads/2016/02/res.png?w=1100" alt="Res" srcset="https://gbhat.wordpress.com/wp-content/uploads/2016/02/res.png 847w, https://gbhat.wordpress.com/wp-content/uploads/2016/02/res.png?w=150&amp;h=39 150w, https://gbhat.wordpress.com/wp-content/uploads/2016/02/res.png?w=300&amp;h=79 300w, https://gbhat.wordpress.com/wp-content/uploads/2016/02/res.png?w=768&amp;h=201 768w" sizes="(max-width: 847px) 100vw, 847px">

None of the AntiVirus solutions that I had access to were detecting this particular sample. So I took a stab at creating a ClamAV custom signature for this executable – turned out to be quite simple (though the approach I used is quick and dirty and not the most robust way to identify all variants).

Here is what I did:

**Step 1**: Run a ClamAV scan on the executable to confirm that the file is not detected as malicious.

<img data-attachment-id="657" data-permalink="https://gaurabb.com/2016/02/11/windows-pup-creating-a-custom-clamav-signature-for-windowpromo-exe/attachment/1/" data-orig-file="https://gbhat.wordpress.com/wp-content/uploads/2016/02/1.png" data-orig-size="817,261" data-comments-opened="1" data-image-title="1" data-image-description="" data-image-caption="" data-large-file="https://gbhat.wordpress.com/wp-content/uploads/2016/02/1.png?w=817" loading="lazy" class="alignnone size-full wp-image-657" src="https://gbhat.wordpress.com/wp-content/uploads/2016/02/1.png?w=1100" alt="1" srcset="https://gbhat.wordpress.com/wp-content/uploads/2016/02/1.png 817w, https://gbhat.wordpress.com/wp-content/uploads/2016/02/1.png?w=150&amp;h=48 150w, https://gbhat.wordpress.com/wp-content/uploads/2016/02/1.png?w=300&amp;h=96 300w, https://gbhat.wordpress.com/wp-content/uploads/2016/02/1.png?w=768&amp;h=245 768w" sizes="(max-width: 817px) 100vw, 817px">

**Step** 2: Run strings on the executable to obtain “signature” string that can be used to create the custom signature for in ClamAV.

**Step 3**: The results from “strings” was not very helpful, so I decided to use the string “**windowpromo.azurewebsites.net**” as my signature string. The fact that the installed PUP calls out to this site host makes me reasonably confident that the sample can be detected based on a signature created using this string.

**Step 4**: I created the hex output for “**windowpromo.azurewebsites.net**” using the **sigtool** utility.

<img data-attachment-id="655" data-permalink="https://gaurabb.com/2016/02/11/windows-pup-creating-a-custom-clamav-signature-for-windowpromo-exe/attachment/4/" data-orig-file="https://gbhat.wordpress.com/wp-content/uploads/2016/02/4.png" data-orig-size="703,83" data-comments-opened="1" data-image-title="4" data-image-description="" data-image-caption="" data-large-file="https://gbhat.wordpress.com/wp-content/uploads/2016/02/4.png?w=703" loading="lazy" class="alignnone size-full wp-image-655" src="https://gbhat.wordpress.com/wp-content/uploads/2016/02/4.png?w=1100" alt="4" srcset="https://gbhat.wordpress.com/wp-content/uploads/2016/02/4.png 703w, https://gbhat.wordpress.com/wp-content/uploads/2016/02/4.png?w=150&amp;h=18 150w, https://gbhat.wordpress.com/wp-content/uploads/2016/02/4.png?w=300&amp;h=35 300w" sizes="(max-width: 703px) 100vw, 703px">

**Step 5**: Created a signature in the following format that ClamAV understands:

<img data-attachment-id="663" data-permalink="https://gaurabb.com/2016/02/11/windows-pup-creating-a-custom-clamav-signature-for-windowpromo-exe/attachment/5/" data-orig-file="https://gbhat.wordpress.com/wp-content/uploads/2016/02/5.png" data-orig-size="754,68" data-comments-opened="1" data-image-title="5" data-image-description="" data-image-caption="" data-large-file="https://gbhat.wordpress.com/wp-content/uploads/2016/02/5.png?w=754" loading="lazy" class="alignnone size-full wp-image-663" src="https://gbhat.wordpress.com/wp-content/uploads/2016/02/5.png?w=1100" alt="5" srcset="https://gbhat.wordpress.com/wp-content/uploads/2016/02/5.png 754w, https://gbhat.wordpress.com/wp-content/uploads/2016/02/5.png?w=150&amp;h=14 150w, https://gbhat.wordpress.com/wp-content/uploads/2016/02/5.png?w=300&amp;h=27 300w" sizes="(max-width: 754px) 100vw, 754px">

The file is saved as “test.ndb”. Two things to note:

-   0 – it is for ClamAv to check for the any file type as target
-   “0a” at the end of the hext string has to be removed

This signature us stored in the custom signature database for ClamAV and when running a scan that needs to reference this custom database, the **–d** switch must be used in Step 6

Step 6: Run **clamscan** again using the newly created signature

 **<img data-attachment-id="658" data-permalink="https://gaurabb.com/2016/02/11/windows-pup-creating-a-custom-clamav-signature-for-windowpromo-exe/attachment/6/" data-orig-file="https://gbhat.wordpress.com/wp-content/uploads/2016/02/6.png" data-orig-size="900,265" data-comments-opened="1" data-image-title="6" data-image-description="" data-image-caption="" data-large-file="https://gbhat.wordpress.com/wp-content/uploads/2016/02/6.png?w=900" loading="lazy" class="alignnone size-full wp-image-658" src="https://gbhat.wordpress.com/wp-content/uploads/2016/02/6.png?w=1100" alt="6" srcset="https://gbhat.wordpress.com/wp-content/uploads/2016/02/6.png 900w, https://gbhat.wordpress.com/wp-content/uploads/2016/02/6.png?w=150&amp;h=44 150w, https://gbhat.wordpress.com/wp-content/uploads/2016/02/6.png?w=300&amp;h=88 300w, https://gbhat.wordpress.com/wp-content/uploads/2016/02/6.png?w=768&amp;h=226 768w" sizes="(max-width: 900px) 100vw, 900px">**

The “.UNOFFICIAL” extension that ClamAV seem to have added is due to the fact that the signature database that we used for this scan is not part of the ClamAV’s project signature database.
