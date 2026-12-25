---
title: A Human Way to Design AI Workflows
description: Four questions for designing AI workflows, with examples from renewals, sales prospecting, and event discovery.
date: "2026-12-06"
shareImage: /images/ai-workflows/share-card.png
---

After piloting an AI workflow at work that spots newly closed deals, drafts questions for the account team, and saves their replies for the next check-in, with the goal of having a clear picture of what the customer wanted, what changed, and who needs to act when we begin contract renewal discussions.

I began using that same mental framework to plan other workflows, from finding prospects in a LinkedIn network to picking which events to attend. The human body gives me a way to remember the various steps of a workflow.

Eyes and ears take in information. Intelligence makes sense of it. Memory keeps what matters. Hands and feet take action, the human gives feedback so that the workflow learns what went well/needs improving, and the loop continues.

<div id="the-four-questions-i-ask"></div>

## Give AI these four things

<figure class="article-diagram">
  <img src="/images/ai-workflows/four-questions.png" alt="Eyes and ears take in email, Slack, or transcripts. A language model makes sense of those inputs. A linked wiki stores what the model can read and update. Tools take permitted actions." width="1500" height="404" loading="lazy" decoding="async" />
  <figcaption><a href="/images/ai-workflows/four-questions.png" target="_blank" rel="noopener">View framework diagram at full size (new tab)</a></figcaption>
</figure>

**Eyes and ears.** Give the AI the sources you’d check yourself and tell it when to look. A newly closed deal can trigger a CRM check. A weekly web crawl can trigger a scan of potential event listings.

**Intelligence.** Let the model ingest the information that it has found, make sense of the raw information so that it can be shaped for the specific goal in mind. This is where taste is important, and continuous input to the intelligence helps it build better context over time for each workflow.

<div id="memory--what-the-next-session-can-pick-up"></div>

**Memory.** Saves what the next run will need, an ever growing pool of context which grows and needs pruning depending on feedback from the real world. My personal AI Brain is a set of linked notes the AI can read and update. I am responsible for pruning the data over time, but now I am like an augmented human. I built mine around [Karpathy's LLM Wiki idea](https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f).

**Hands and feet.** Give the system tools to take a defined action, like sending a reminder or submitting a registration. Decide which actions it can take on its own and which need approval.

Save the result of an action so the next run can use it. A teammate’s reply can reveal a renewal risk.  A discussion from an event can provide the next rabbit hole for more learning.

## A Few Examples

<div id="renewals-that-start-at-onboarding"></div>

<div id="how-i-would-use-it-on-a-monday-morning"></div>

### Catch renewal risks early

Delayed production rollout in a first year customer is a renewal risk I want to see early. A customer's second team raising other execution challenges presents an opportunity for an upsell. In both cases, I want the evidence, a suggested owner, and a next step to push towards an outcome.

In my pilot, the workflow drafted questions for the onboarding specialist based on recorded data, I reviewed the messages before sending, and replies were then ingested to build an up to date picture of the customer’s health. When a goal, milestone, or owner is missing, the system would ask the right teammate and send routine reminders on an agreed cadence.

<figure class="article-diagram">
  <img src="/images/ai-workflows/renewals.png" alt="Spot new accounts in the CRM, find gaps and draft questions, send approved team check-ins, then save replies in the account wiki. Use the accumulated history to flag risks, opportunities, and next steps." width="1500" height="314" loading="lazy" decoding="async" />
  <figcaption><a href="/images/ai-workflows/renewals.png" target="_blank" rel="noopener">View renewals diagram at full size (new tab)</a></figcaption>
</figure>

Each reply becomes a dated, source-linked entry in the customer’s wiki. At the next check-in, the model compares the latest update with the account history and flags what needs attention before renewal. This changed the way I work as I could dive deeper into every account at scale versus previous manual workflows.

<div id="finding-sales-opportunities-in-my-network"></div>

### Personalised prospecting at scale

I’d use a salesperson’s LinkedIn connections export to build a shortlist of people worth talking to. The AI checks public company sources against a brief on the product and its intended buyer. For every possible match, it gives me a reason to reach out and a source I can check.

Say I sell sales enablement software and a contact’s company is growing its sales team. I’d ask how the team handles new sales hire onboarding and the time for a sales rep to start closing deals. The AI drafts that message tailored to a specific pain, I decide if it's an angle that makes sense.

<figure class="article-diagram">
  <img src="/images/ai-workflows/sales-prospecting.png" alt="Read connections and company sites, check for signs of product fit, queue outreach for seller review, then save replies and prospect context. Use replies to tailor demos and product materials." width="1500" height="314" loading="lazy" decoding="async" />
  <figcaption><a href="/images/ai-workflows/sales-prospecting.png" target="_blank" rel="noopener">View sales prospecting diagram at full size (new tab)</a></figcaption>
</figure>

With such a workflow, it is now possible to be continuously aware of how a salesperson’s network changes over time, and be able to reach out in a timely, relevant, personal manner. Gone are the days of canned generic responses spammed across an audience.

<div id="turning-event-discovery-into-a-learning-loop"></div>

### Event discovery and personal growth

I now use Grok to shortlist new events covering AI discussions for Go To Market applications, Google Sheets serves as the UI, I make the judgement call for which events the AI can sign me up for. A scheduled search checks organizer pages and event listings. The AI ranks them by topic, date, and location, then adds the registration link and a reason to attend.

When I mark a row Interested, the workflow registers me for a supported free event and logs the confirmation. If there’s a fee or a field it can’t answer, it hands the form back to me.

<figure class="article-diagram">
  <img src="/images/ai-workflows/event-discovery.png" alt="Read event listings and organizer pages, rank events by topic, date, and location, register after marking Interested, then file Plaud notes in the personal wiki. Use event takeaways to guide the next search." width="1500" height="314" loading="lazy" decoding="async" />
  <figcaption><a href="/images/ai-workflows/event-discovery.png" target="_blank" rel="noopener">View event discovery diagram at full size (new tab)</a></figcaption>
</figure>

At the event, I’d use Plaud to record talks and discussions where recording is allowed. I’d save useful takeaways and open questions in my personal AI Brain, with links to the transcripts. The next search can use those notes to find events that go deeper into what I want to learn. After each event I give the AI a short snippet of the insight I have gained from attending so my learning is not forgotten and can compound.

<div id="how-id-try-this-on-any-workflow"></div>

## Test one workflow against how you do it today

Pick a task you repeat. Write down what triggers the need to do it, what information you trust, and what a finished result looks like. Using the framework above, you will have a good place to start on how different tools like Email, Web search, local md files can fit into each step of the workflow and how it all comes together.

Once the drafts hold up, give it feedback if the outcome is not what you expected. Before you know it your agents will be handling the boring parts of your workflows, allowing you to achieve more with less time and effort.
