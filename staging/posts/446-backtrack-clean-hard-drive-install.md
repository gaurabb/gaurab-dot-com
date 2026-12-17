Every time I try to install BT on a Virtual machine, I mess up the steps. So here is the relevant section from the site below.

Reference: <a href="http://www.backtrack-linux.org/tutorials/backtrack-hard-drive-install/">http://www.backtrack-linux.org/tutorials/backtrack-hard-drive-install/</a>

**Backtrack clean Hard Drive Install**

This method of install is the simplest available. The assumption is that the whole hard drive is going to be used for Backtrack.

Steps:

1\. Boot the VM using the ISO

2\. In the console type “startx” to get to the KDE GUI

3\. Open terminal and type *ubiquity*

4\. Follow the instructions on the subsequent pages and at the end click Install

<a href="http://gbhat.wordpress.com/wp-content/uploads/2013/03/image.png"><img loading="lazy" style="display:inline;border-width:0;" title="image" border="0" alt="image" src="https://gbhat.wordpress.com/wp-content/uploads/2013/03/image_thumb.png?w=244&amp;h=244" width="244" height="244"></a>

5\. Allow the installation process to complete and reboot

6\. Login to BT using default credentials, root/toor. Change the root password

7\. Fix the frame buffer splash by typing “fix-splash” ( or “fix-splash800” if you wish 600×800 frame buffer), reboot.

Also, in a Linux virtual machine, shared folders appear under /mnt/hgfs, just in case 🙂

Finally: <a title="http://www.vmware.com/support/ws55/doc/ws_newguest_tools_linux.html" href="http://www.vmware.com/support/ws55/doc/ws_newguest_tools_linux.html">http://www.vmware.com/support/ws55/doc/ws_newguest_tools_linux.html</a>
