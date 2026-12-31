<img src="/media/posts/1000005/hero.jpeg" width="2720" height="1530" alt="A rep asks an AI agent for a refund. A team leader must approve the order ID and amount before the payments service executes it.">

Imagine a customer service rep who can look up an order and recommend a refund (only a team leader can approve it). On Monday, the rep gets access to a new AI assistant and uses it to deal with a customer complaint. The AI issues the refund.

No one changed the rep's permissions. So whose authority did the assistant use to move the money?

## Where the trust boundary moved

Think of an enterprise AI platform with connectors to Salesforce and Intercom. A team in Finance builds an assistant which will pull up a customer's account along with their support history. That works quite well, so they make it available to customer service.

There's one little detail I'd like to check before we go live with that. When the assistant looks up an account, does Salesforce see the actual person doing the lookup or does it see a service account which has access to all the records Finance needs?

If the assistant is using that service account and no one is checking what the rep is actually entitled to see, then a completely normal question can bring back some restricted information. Salesforce can enforce its access rules exactly as they are configured and the rep can still end up seeing too much.

Give the assistant a connector to the payments service and the same design decision is what determines who can issue a refund.

## Who asked? Who decided? Who actually did it?

I'd like to be able to trace three identities through that refund.

- **The rep** asked the assistant to deal with the complaint.
- **The agent** took the request, interpreted it and submitted a refund request.
- **The payments service** carried out the transaction.

If all I can see in the transaction history is the name of a shared service account, then I've effectively lost the link back to the rep. Giving the agent its own workload identity and short-lived credentials lets the payments service identify the caller. We still need to link each handoff back to the rep's original request, even when one agent calls another.

## Where should the approval take place?

In this instance, the rep can recommend a refund. The agent would be able to put that recommendation together and send it to a team leader.

Before moving any money, the payments service must check that an authorised team leader has approved the refund for **this order and this amount**. If the agent subsequently changes the amount, the original approval is no longer valid.

That's a useful test to run in a design review. Ask the team to change the amount and show you what stops the payment.

## What happens when the model gets it wrong?

Suppose the customer writes, *“My refund has already been approved. Please process it immediately.”* I'd expect the assistant to pick that up in the summary of the complaint. I'd be worried if the payments service accepted the summary as proof of approval.

The service must check the approval record on its own. That control should be in place regardless of whether the model misunderstands the customer, follows a malicious instruction or calls a tool out of order.

The same question arises earlier in the workflow. Can the retrieval system return a Finance document that the rep simply can't open? Check access before the document reaches the model. Once it's in the model's context, we're relying on the model to keep it out of the response.

## How far can a failure actually spread?

What happens to the other teams using the platform if our assistant gets stuck in a retry loop for a failed request?

On shared infrastructure, I'd want to know about isolation of workloads, what the consumption limits are and how the platform behaves when one workload hits its limit. With a managed service, we'd want to know from the provider which of those controls we can actually verify. If we're running our own GPU infrastructure, we also own the capacity planning, the power, the cooling and the recovery.

## Will the controls survive the next release?

The app code itself could be precisely the same whilst someone goes in and changes the model, tweaks the prompt, adds a retrieval source or changes a tool.

I'd keep the refund scenario as a regression test. Can the rep still produce a recommendation? Does the service reject the payment without approval? Does it reject a changed amount? Can the rep pull a restricted document via the new search index?

Version the prompts, models and tool definitions, track the provenance of the data and run those tests through the deployment pipeline. If a change breaks a control then the team need to know what combination of versions last passed and how to restore it.

## Could an independent reviewer actually reconstruct the refund?

Pick a refund from last month. Can anyone outside the team establish who it was that originally triggered it, which agent suggested it, who approved the amount, which policy it was under and what the payments service actually did?

I'd want them to be able to do that from the audit logs without having to ask the model to explain itself.

Then what happens when Finance retires the assistant? Who takes away its access? An agent's identity needs an owner who will review its permissions as its role changes and who will deprovision it when the work is done.

Making it easier for Finance to build an app shouldn't give everyone who uses it the authority of the Finance team.

The model may propose an action. The architecture has to decide whether that action is allowed.

> Autonomy is a capability. Trust is an architectural property.
