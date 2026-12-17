**Entity Framework 4.0: Pluralize or singularize generated object names**

<a href="http://lh3.ggpht.com/-drM4hmHpqU8/TlZ_rl2KHyI/AAAAAAAAACU/gCBy_SL4oTs/s1600-h/image%25255B2%25255D.png"><img loading="lazy" title="image" border="0" alt="image" src="https://i0.wp.com/lh6.ggpht.com/-rrVAIkVrwZA/TlZ_sJ0z8UI/AAAAAAAAACY/PeRbr5Iqk3A/image_thumb.png" width="236" height="244"></a>

One of the main additions to the Entity Framework 4.0 is the checkbox shown in the screenshot below:

**Pluralize or singularize generated object names**

In the previous versions of Entity Framework, by default the Entity Set Name and Entity Name were same, shown the screen shot below:

<a href="http://lh4.ggpht.com/-2X_vJW4Onnc/TlZ_s7OCqmI/AAAAAAAAACc/EzgRY6UUOy8/s1600-h/clip_image004%25255B3%25255D.png"><img loading="lazy" title="clip_image004" border="0" alt="clip_image004" src="https://i0.wp.com/lh6.ggpht.com/-jhBdWikECaw/TlZ_tXcC7TI/AAAAAAAAACg/U_xBelcxb3c/clip_image004_thumb.png" width="244" height="40"></a>

This caused a lot of confusion for the developers when they started coding against the model.

In Entity Framework 4.0 a new feature has been introduced via the check box mentioned above. This check box is selected by default and provides, amongst others, for the pluralization or singularization of the Entity name. This checkbox practically follows the rule wherein it marked all Entity Types as singular and the Entity Set name as plural. Below is an example wherein this checkbox has been used to pluralize the Entity Set Name. You can uncheck the control to get back to the older – both name same format.

<a href="http://lh4.ggpht.com/-m577Lo1AtjI/TlZ_txWGr4I/AAAAAAAAACk/viytPJf1y_Y/s1600-h/clip_image005%25255B3%25255D.png"><img loading="lazy" title="clip_image005" border="0" alt="clip_image005" src="https://i0.wp.com/lh5.ggpht.com/-ISKuv0z2Jrg/TlZ_uQOx0YI/AAAAAAAAACo/3VQnw6-8ikU/clip_image005_thumb.png" width="244" height="42"></a>
