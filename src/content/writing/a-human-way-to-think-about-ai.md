---
title: A Human Way to Design AI Workflows
description: Four questions for designing AI workflows, with examples from renewals, sales prospecting, and event discovery.
date: "2026-12-06"
---

When friends ask me how to use AI beyond being a glorified search engine, I ask them to think about how they get something done. In general, it can be broken down in a few steps. Information ingestion (via our eyes and ears), processing the information with intelligence (cerebral cortex), keeping the insights post information processing (neocortex) and using the insights to take action to complete a task (hands and legs).

That’s the analogy I use when I’m figuring out where AI fits into work I already do. I start with the task I want to make easier, then trace what has to happen for it to get done. Where do I look for information? What do I do with it? What will I need next time? Who takes the next step?

## The four questions I ask

<figure class="article-diagram">
  <img src="/images/ai-workflows/four-questions.png" alt="Eyes and ears take in email, Slack, or transcripts. A language model makes sense of those inputs. A linked wiki stores what the model can read and update. Tools take permitted actions." width="1500" height="404" loading="lazy" decoding="async" />
  <figcaption><a href="/images/ai-workflows/four-questions.png" target="_blank" rel="noopener">View framework diagram at full size (new tab)</a></figcaption>
</figure>

**Eyes and ears.** What would I look at if I were doing this myself? Pick the sources you trust and decide when the workflow should look at them. That could mean checking the CRM when a deal closes, or checking event listings once a week.

**Intelligence.** What should the model make of what it finds? Give it a job you can check, like comparing two updates, pulling out a missing detail, or explaining why something might be a fit. Ask it to show what it used and flag where the evidence runs out.

<div id="memory--what-the-next-session-can-pick-up"></div>

**Memory.** What would I want to remember the next time this runs? I keep dated notes, decisions and corrections in a linked wiki, alongside links to the original evidence. The model can read and update those files across sessions. I borrowed the approach from [Andrej Karpathy’s LLM wiki pattern](https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f).

**Hands and feet.** What should happen next, and who gets to say yes? The software around the model gives it tools to send a reminder, update a sheet or submit a form. I set the permission for each step based on what happens if it gets that step wrong.

The loop starts to get interesting when an action brings in new information. A teammate replies, a prospect tells me what they care about, or an event gives me new insights on how to think. I want to design continuously iterative loops that self improve and improve thyself.

<div id="how-i-would-use-it-on-a-monday-morning"></div>

## Renewals that start at onboarding

I’ve piloted a version of this in renewals. The workflow checked for newly closed deals and drafted follow-up questions for the account team. A person reviewed the messages before sending, and the workflow saved replies for later check-ins. It gave me a way to start asking what the customer wanted to achieve while we still had time to help.

Here’s how I’d build out the loop. On a schedule, the workflow checks the CRM and the customer’s wiki page. If a success criterion or an owner is missing, it prompts the right teammate and follows up at an agreed cadence. Each reply becomes a dated entry in the LLM wiki, linked to the original thread. Over time, that page holds the customer’s history from onboarding to renewal, including what changed and why.

<figure class="article-diagram">
  <img src="/images/ai-workflows/renewals.png" alt="Spot new accounts in the CRM, find gaps and draft questions, send approved team check-ins, then save replies in the account wiki. Use the accumulated history to flag risks, opportunities, and next steps." width="1500" height="314" loading="lazy" decoding="async" />
  <figcaption><a href="/images/ai-workflows/renewals.png" target="_blank" rel="noopener">View renewals diagram at full size (new tab)</a></figcaption>
</figure>

At the next check-in, the AI compares the latest reply with that history. A delayed rollout could be a risk. A second team asking about the product could be an expansion opportunity. I’d want each flag to come with the evidence, a suggested owner and a next step, so I can decide where to spend my time before renewal.

## Finding sales opportunities in my network

If I were working through a large contact list, I’d start with the salesperson’s own LinkedIn connections export and public company pages. I’d give the model a short brief on what I sell, who it helps and what signals suggest a fit. The output I want is a shortlist with a reason to talk to each person and a source I can check.

Say I sell onboarding software and a contact’s company is hiring implementation managers. That gives me a reason to ask how they’re handling handoffs as the team grows. The AI drafts a short opener around that question. I review it and decide whether to reach out.

<figure class="article-diagram">
  <img src="/images/ai-workflows/sales-prospecting.png" alt="Read connections and company sites, check for signs of product fit, queue outreach for seller review, then save replies and prospect context. Use replies to tailor demos and product materials." width="1500" height="314" loading="lazy" decoding="async" />
  <figcaption><a href="/images/ai-workflows/sales-prospecting.png" target="_blank" rel="noopener">View sales prospecting diagram at full size (new tab)</a></figcaption>
</figure>

The reply is where the useful context comes from. If the prospect tells me that key details get lost between sales and implementation, I’d save that in the wiki with the conversation history. The next thing the AI drafts can be a demo walkthrough or a one-pager built around that exact handoff, using examples I can back up.

## Turning event discovery into a learning loop

Say I want to meet people working on AI in GTM. I’d set up a scheduled search of organizer pages and event listings, then have the model shortlist events by topic, date and location. I’d put the results in Google Sheets with the registration link and a line on why each event made the cut.

When I mark an event as Interested, that’s my go-ahead for the workflow to register me and log the confirmation in the sheet. I’d start with free events it can register for. If there’s a fee or a field it can’t answer, it hands the form back to me.

<figure class="article-diagram">
  <img src="/images/ai-workflows/event-discovery.png" alt="Read event listings and organizer pages, rank events by topic, date, and location, register after marking Interested, then file Plaud notes in the personal wiki. Use event takeaways to guide the next search." width="1500" height="314" loading="lazy" decoding="async" />
  <figcaption><a href="/images/ai-workflows/event-discovery.png" target="_blank" rel="noopener">View event discovery diagram at full size (new tab)</a></figcaption>
</figure>

At the event, I’d use Plaud to record discussions and presentations where recording is allowed. The transcripts feed my personal LLM wiki, where I can keep source-linked takeaways and questions worth following up on. The next search can use those notes to find events that go deeper into what I’m actually curious about.

## How I’d try this on any workflow

I’d pick one task I already repeat and write down what kicks it off, which sources I trust and what a usable result looks like. I’d time the way I do it today, then try the AI version in draft mode on a few real cases. I’d compare the time it takes to get to a usable result, including checking sources and fixing drafts, and look for anything important the AI missed.

Once the draft holds up, I’d give the system one action and a clear rule for when it can take it. I’d also save the corrections that should carry forward and check whether the next run uses them. That’s how I’d tell if I’m building a workflow that makes my week easier.

What’s one task you repeat where the next run could start with what you learned last time?
