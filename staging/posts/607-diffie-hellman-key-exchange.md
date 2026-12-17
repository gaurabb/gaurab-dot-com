**Diffie-Hellman – Layman terms**

Basic info (**<u>table 1</u>**):

<table>
<tbody>
<tr>
<td width="164">(2<sup>x</sup>)<sup>y</sup> = 2<sup>xy</sup> = (2<sup>y</sup>)<sup>x</sup></td>
</tr>
</tbody>
</table>

For DH, x and y are very large numbers.

Step 1: GB selects a large random number, x.

Step 2: GB raises 2 to the power of x and obtains, say G (=2<sup>x</sup>).

Step 3: GB sends G to SB.

Step 4: SB selects a large random number, y.

Step 5: SB raises 2 to the power of y and obtains, say S (=2<sup>y</sup>).

Step 6: SB sends S to GB.

Step 7: Following calculations are performed

<table>
<tbody>
<tr>
<td width="167">SB calculations</td>
<td width="160">GB calculations</td>
</tr>
<tr>
<td width="167">S<sup>x</sup></td>
<td width="160">G<sup>x</sup></td>
</tr>
<tr>
<td width="167">(2<sup>y</sup>)<sup>x</sup> <strong><u>from Step 5</u></strong></td>
<td width="160">(2<sup>x</sup>)<sup>y</sup> <strong><u>from Step 2</u></strong></td>
</tr>
<tr>
<td width="167">2<sup>yx</sup> <strong><u>from table 1</u></strong></td>
<td width="160">2<sup>xy</sup> <strong><u>from table 1</u></strong></td>
</tr>
<tr>
<td width="167">(2<sup>x</sup>)<sup>y </sup><strong><u>from table 1</u></strong></td>
<td width="160">(2<sup>x</sup>)<sup>y </sup><strong><u>from table 1</u></strong></td>
</tr>
</tbody>
</table>

Step 8: Both SB and GB now has a shared secret without actually have to transfer the key.
