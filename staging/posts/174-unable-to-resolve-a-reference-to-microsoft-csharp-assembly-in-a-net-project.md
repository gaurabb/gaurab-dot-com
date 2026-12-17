In one of my projects I saw that the Microsoft.Csharp reference is not found.

<a href="http://lh5.ggpht.com/-NpAywsd_ok4/Tv06XJIbafI/AAAAAAAAADs/fnrNdgh3Ugg/s1600-h/clip_image001%25255B3%25255D.png"><img loading="lazy" title="clip_image001" border="0" alt="clip_image001" src="https://i0.wp.com/lh3.ggpht.com/-3XtzOevWYTk/Tv06X84SBAI/AAAAAAAAAD0/TXlW0e3jNOI/clip_image001_thumb.png" width="232" height="92"></a>

It was strange because for other projects the reference is resolved fine.

Resolution: Somehow my current project framework got pushed to v3.5.

I changed it to v4.0 and that fixed the issue.

It is important that you save the changes before the project framework is changed because the project will re load and you may lose any unsaved work.
