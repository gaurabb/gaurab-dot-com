1.  Open Microsoft Management Console (Start->Run->mmc).
2.  In the Console window select File->Add/Remove Snap-In.
3.  In the “Add or Remove Snap Ins” window, select “Group Policy Objects” and click the “Add” button.
4.  In the “Select Group Policy Object” dialog box ensure that “Group Policy Object” is set to “Local Computer”.
5.  Click Finish in the “Select Group Policy Object” dialog box.
6.  Click Ok to close the “Add or Remove Snap Ins” window.
7.  The “Local Computer Policy will now be listed under the “Console Root” folder on the left pane.
8.  Navigate to Local Computer Policy->Computer Configuration-> Windows Settings->Security Settings->Local Policies-> Audit Policy
9.  Right click on “Audit Privilege Use” Policy and select Properties.
10.  Set the Success and Failure check boxes and click Ok to close the properties window.
11.  Exit the tool.
12.  Your new Audit Policy to check Privilege Use should be ready in a couple of second time.
