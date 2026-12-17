Routes in ruby are already confusing for a “new to ruby” person like myself. All my understanding of the fundamentals (read from <a href="http://guides.rubyonrails.org/routing.html)">http://guides.rubyonrails.org/routing.html)</a> went for a walk when I saw the following in routes.rb file in one of the projects:

resources    :photos

AND

But the controller, PhotosController only contained definition for **show**.

Where are the other methods???

As usual <a href="http://stackoverflow.com/">http://stackoverflow.com/</a> came to the rescue and Miguel, Rajesh and Oliver provided the reasoning.

This note is to summarize the discussion on the thread here: <a href="http://stackoverflow.com/questions/18699721/rails-resource-controllers">http://stackoverflow.com/questions/18699721/rails-resource-controllers</a>.

When some one defines a resource in routes.rb using the syntax above, Rails created the following routes for the 7 HTTP methods:

<table cellspacing="0" cellpadding="2" width="400" border="0">
<tbody>
<tr>
<td valign="top" width="133">HTTP method</td>
<td valign="top" width="133">Route</td>
<td valign="top" width="133">Action</td>
</tr>
<tr>
<td valign="top" width="133">GET</td>
<td valign="top" width="133">/photos</td>
<td valign="top" width="133">index</td>
</tr>
<tr>
<td valign="top" width="133">GET</td>
<td valign="top" width="133">/photos/new</td>
<td valign="top" width="133">new</td>
</tr>
<tr>
<td valign="top" width="133">POST</td>
<td valign="top" width="133">/photos</td>
<td valign="top" width="133">create</td>
</tr>
<tr>
<td valign="top" width="133">GET</td>
<td valign="top" width="133">/photos/:id</td>
<td valign="top" width="133">show</td>
</tr>
<tr>
<td valign="top" width="133">GET</td>
<td valign="top" width="133">/photos/:id/edit</td>
<td valign="top" width="133">edit</td>
</tr>
<tr>
<td valign="top" width="133">PUT/PATCH</td>
<td valign="top" width="133">/photos/:id</td>
<td valign="top" width="133">update</td>
</tr>
<tr>
<td valign="top" width="133">DELETE</td>
<td valign="top" width="133">/photos/:id</td>
<td valign="top" width="133">destroy</td>
</tr>
</tbody>
</table>

If we want our application to take action on these method requests then we got to define these in the corresponding controller class, PhotosController.

In cases where the route is defined using \[resources    :photos\] and one or more of these action methods are not defined in the controller, Rails will throw an exception (code 500).

So what is the correct way to define only the action methods that we will use. As mentioned by Oliver/Miguel in the stackoverflow.com thread use definition like one of the following when defining the route:

resources :photos, only: \[:show, :index, &lt;other action methods you NEED&gt;\]

OR

resources :photos, except: \[:create, :new, &lt;other action methods you **<u>DO NOT</u>** NEED&gt;\]
