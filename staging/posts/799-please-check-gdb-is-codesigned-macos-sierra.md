Running GDB on macOS Sierra failed with the error below:

<pre>Starting program: /Users/gaurabb/Desktop/Coding-Projects/CLang/a.out
Unable to find Mach task port for process-id 68306: (os/kern) failure (0x5).
&nbsp;(please check gdb is codesigned - see taskgated(8))</pre>

Steps I followed to address this (based on references at the end):

**Step 1: Codesign GDB following steps**

**Step 1.1**

<img data-attachment-id="804" data-permalink="https://gaurabb.com/2017/04/04/please-check-gdb-is-codesigned-macos-sierra/mac-err-1/" data-orig-file="https://gbhat.wordpress.com/wp-content/uploads/2017/04/mac-err-1.png" data-orig-size="1120,342" data-comments-opened="1" data-image-title="MAC-Err-1" data-image-description="" data-image-caption="" data-large-file="https://gbhat.wordpress.com/wp-content/uploads/2017/04/mac-err-1.png?w=1024" loading="lazy" class="alignnone  wp-image-804" src="https://gbhat.wordpress.com/wp-content/uploads/2017/04/mac-err-1.png?w=461&amp;h=141" alt="MAC-Err-1" width="461" height="141" srcset="https://gbhat.wordpress.com/wp-content/uploads/2017/04/mac-err-1.png?w=461&amp;h=141 461w, https://gbhat.wordpress.com/wp-content/uploads/2017/04/mac-err-1.png?w=922&amp;h=282 922w, https://gbhat.wordpress.com/wp-content/uploads/2017/04/mac-err-1.png?w=150&amp;h=46 150w, https://gbhat.wordpress.com/wp-content/uploads/2017/04/mac-err-1.png?w=300&amp;h=92 300w, https://gbhat.wordpress.com/wp-content/uploads/2017/04/mac-err-1.png?w=768&amp;h=235 768w" sizes="auto, (max-width: 461px) 100vw, 461px">

**Step 1.2**

<img data-attachment-id="812" data-permalink="https://gaurabb.com/2017/04/04/please-check-gdb-is-codesigned-macos-sierra/mac-err-2/" data-orig-file="https://gbhat.wordpress.com/wp-content/uploads/2017/04/mac-err-2.png" data-orig-size="1212,848" data-comments-opened="1" data-image-title="MAC-Err-2" data-image-description="" data-image-caption="" data-large-file="https://gbhat.wordpress.com/wp-content/uploads/2017/04/mac-err-2.png?w=1024" loading="lazy" class="alignnone  wp-image-812" src="https://gbhat.wordpress.com/wp-content/uploads/2017/04/mac-err-2.png?w=419&amp;h=293" alt="MAC-Err-2" width="419" height="293" srcset="https://gbhat.wordpress.com/wp-content/uploads/2017/04/mac-err-2.png?w=419&amp;h=293 419w, https://gbhat.wordpress.com/wp-content/uploads/2017/04/mac-err-2.png?w=838&amp;h=586 838w, https://gbhat.wordpress.com/wp-content/uploads/2017/04/mac-err-2.png?w=150&amp;h=105 150w, https://gbhat.wordpress.com/wp-content/uploads/2017/04/mac-err-2.png?w=300&amp;h=210 300w, https://gbhat.wordpress.com/wp-content/uploads/2017/04/mac-err-2.png?w=768&amp;h=537 768w" sizes="auto, (max-width: 419px) 100vw, 419px">

**Step 1.3**

<img data-attachment-id="811" data-permalink="https://gaurabb.com/2017/04/04/please-check-gdb-is-codesigned-macos-sierra/mac-err-4/" data-orig-file="https://gbhat.wordpress.com/wp-content/uploads/2017/04/mac-err-4.png" data-orig-size="1218,840" data-comments-opened="1" data-image-title="MAC-Err-4" data-image-description="" data-image-caption="" data-large-file="https://gbhat.wordpress.com/wp-content/uploads/2017/04/mac-err-4.png?w=1024" loading="lazy" class="alignnone  wp-image-811" src="https://gbhat.wordpress.com/wp-content/uploads/2017/04/mac-err-4.png?w=416&amp;h=287" alt="MAC-Err-4" width="416" height="287" srcset="https://gbhat.wordpress.com/wp-content/uploads/2017/04/mac-err-4.png?w=416&amp;h=287 416w, https://gbhat.wordpress.com/wp-content/uploads/2017/04/mac-err-4.png?w=832&amp;h=574 832w, https://gbhat.wordpress.com/wp-content/uploads/2017/04/mac-err-4.png?w=150&amp;h=103 150w, https://gbhat.wordpress.com/wp-content/uploads/2017/04/mac-err-4.png?w=300&amp;h=207 300w, https://gbhat.wordpress.com/wp-content/uploads/2017/04/mac-err-4.png?w=768&amp;h=530 768w" sizes="auto, (max-width: 416px) 100vw, 416px">

**Step 1.4**

<img data-attachment-id="821" data-permalink="https://gaurabb.com/2017/04/04/please-check-gdb-is-codesigned-macos-sierra/mac-err-4-2/" data-orig-file="https://gbhat.wordpress.com/wp-content/uploads/2017/04/mac-err-41.png" data-orig-size="1274,836" data-comments-opened="1" data-image-title="MAC-Err-4" data-image-description="" data-image-caption="" data-large-file="https://gbhat.wordpress.com/wp-content/uploads/2017/04/mac-err-41.png?w=1024" loading="lazy" class="alignnone  wp-image-821" src="https://gbhat.wordpress.com/wp-content/uploads/2017/04/mac-err-41.png?w=345&amp;h=226" alt="MAC-Err-4" width="345" height="226" srcset="https://gbhat.wordpress.com/wp-content/uploads/2017/04/mac-err-41.png?w=345&amp;h=226 345w, https://gbhat.wordpress.com/wp-content/uploads/2017/04/mac-err-41.png?w=690&amp;h=453 690w, https://gbhat.wordpress.com/wp-content/uploads/2017/04/mac-err-41.png?w=150&amp;h=98 150w, https://gbhat.wordpress.com/wp-content/uploads/2017/04/mac-err-41.png?w=300&amp;h=197 300w" sizes="auto, (max-width: 345px) 100vw, 345px">

Step 1.5

<img data-attachment-id="808" data-permalink="https://gaurabb.com/2017/04/04/please-check-gdb-is-codesigned-macos-sierra/mac-err-6/" data-orig-file="https://gbhat.wordpress.com/wp-content/uploads/2017/04/mac-err-6.png" data-orig-size="1438,328" data-comments-opened="1" data-image-title="MAC-Err-6" data-image-description="" data-image-caption="" data-large-file="https://gbhat.wordpress.com/wp-content/uploads/2017/04/mac-err-6.png?w=1024" loading="lazy" class="alignnone  wp-image-808" src="https://gbhat.wordpress.com/wp-content/uploads/2017/04/mac-err-6.png?w=557&amp;h=127" alt="MAC-Err-6" width="557" height="127" srcset="https://gbhat.wordpress.com/wp-content/uploads/2017/04/mac-err-6.png?w=557&amp;h=127 557w, https://gbhat.wordpress.com/wp-content/uploads/2017/04/mac-err-6.png?w=1114&amp;h=254 1114w, https://gbhat.wordpress.com/wp-content/uploads/2017/04/mac-err-6.png?w=150&amp;h=34 150w, https://gbhat.wordpress.com/wp-content/uploads/2017/04/mac-err-6.png?w=300&amp;h=68 300w, https://gbhat.wordpress.com/wp-content/uploads/2017/04/mac-err-6.png?w=768&amp;h=175 768w, https://gbhat.wordpress.com/wp-content/uploads/2017/04/mac-err-6.png?w=1024&amp;h=234 1024w" sizes="auto, (max-width: 557px) 100vw, 557px">

Step 1.6

<img data-attachment-id="824" data-permalink="https://gaurabb.com/2017/04/04/please-check-gdb-is-codesigned-macos-sierra/mac-err-6-2/" data-orig-file="https://gbhat.wordpress.com/wp-content/uploads/2017/04/mac-err-61.png" data-orig-size="1176,796" data-comments-opened="1" data-image-title="MAC-Err-6" data-image-description="" data-image-caption="" data-large-file="https://gbhat.wordpress.com/wp-content/uploads/2017/04/mac-err-61.png?w=1024" loading="lazy" class="alignnone  wp-image-824" src="https://gbhat.wordpress.com/wp-content/uploads/2017/04/mac-err-61.png?w=448&amp;h=303" alt="MAC-Err-6" width="448" height="303" srcset="https://gbhat.wordpress.com/wp-content/uploads/2017/04/mac-err-61.png?w=448&amp;h=303 448w, https://gbhat.wordpress.com/wp-content/uploads/2017/04/mac-err-61.png?w=896&amp;h=606 896w, https://gbhat.wordpress.com/wp-content/uploads/2017/04/mac-err-61.png?w=150&amp;h=102 150w, https://gbhat.wordpress.com/wp-content/uploads/2017/04/mac-err-61.png?w=300&amp;h=203 300w, https://gbhat.wordpress.com/wp-content/uploads/2017/04/mac-err-61.png?w=768&amp;h=520 768w" sizes="auto, (max-width: 448px) 100vw, 448px">

**Step 2:** 

    **Step 2.1:** Create a file named **.gdbinit** in the /Users/&lt;username&gt;

    **Step 2.2:** Add the following to the file:  set startup-with-shell off

                    This disables use of a shell that GDB uses to start the program in Unix based systems

**Step 3: Open a terminal and run:**

<pre><b> sudo killall taskgated</b></pre>

***taskgated** is a system daemon that implements a policy for the task\_for\_pid system service.  When the kernel is asked for the task port of a process, and preliminary access control checks pass, it invokes this daemon (via launchd) to make the decision.*

**Step 4: In the terminal, run:**

<pre><b> codesign -f -s "gdb-cert" /usr/local/bin/gdb&nbsp;</b></pre>

These steps  should address the error.

### References:

<a href="https://gcc.gnu.org/onlinedocs/gnat_ugn/Codesigning-the-Debugger.html">https://gcc.gnu.org/onlinedocs/gnat_ugn/Codesigning-the-Debugger.html</a>

<a href="https://sourceware.org/gdb/onlinedocs/gdb/Starting.html">https://sourceware.org/gdb/onlinedocs/gdb/Starting.html</a>

<a href="https://developer.apple.com/legacy/library/documentation/Darwin/Reference/ManPages/man8/taskgated.8.html">https://developer.apple.com/legacy/library/documentation/Darwin/Reference/ManPages/man8/taskgated.8.html</a>
