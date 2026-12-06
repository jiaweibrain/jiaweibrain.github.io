---
title: A human way to think about AI
description: I use eyes, ears, memory, and hands to explain what an AI system can see, remember, and do.
date: "2026-12-06"
topic: Working with AI
image: /images/ai-human-analogy.jpg
imageAlt: A limestone head in profile with layered stone silhouettes behind it.
---

When friends ask me how to use AI at work, I ask them to picture a new teammate. Imagine that person is smart and quick to pick things up. On their first day, what would you give them? Probably some messages to read, a few conversations to listen to, a place to keep notes, and a way to follow up.

I like this analogy because it takes me from “How smart is the AI?” to four more practical questions. What can it see? What can it make of what it sees? What can it remember? And what can it do?

<dl class="model-map" aria-label="The four parts of the analogy">
  <div><dt>Eyes and ears</dt><dd>Data sources</dd></div>
  <div><dt>Intelligence</dt><dd>Language model</dd></div>
  <div><dt>Memory</dt><dd>LLM wiki</dd></div>
  <div><dt>Hands and feet</dt><dd>AI harness and tools</dd></div>
</dl>

## Eyes and ears · What the AI can take in

A teammate might learn what happened on an account by reading Gmail, catching up on Slack, or listening to a meeting recording. An AI system can draw on those same inputs when we give it the relevant access. A connector can retrieve an email thread or search a Slack channel. A transcript can give the model something to read from the recording.

Say I ask, “What did we promise the customer?” The answer will depend on what the system can see. The account notes might say we’re aiming for Friday, while a later email says we agreed to Monday. I’d want the system to show me the messages it used, especially when different sources tell different stories.

## Intelligence · What the model does with the context

The large language model, or LLM, is the part that takes my request and the context it receives and tries to make sense of them. It can summarize a conversation, compare two versions of a plan, or draft a follow-up that brings several threads together.

I get better results when I tell it what I want to know. “Give me an account update” leaves a lot of room for interpretation. “List the commitments we made, who owns each one, and where it was confirmed” gives me an answer I can actually use and check.

## Memory · What the next session can pick up

A teammate who joins a meeting today can take notes that help them prepare for a meeting next month. I use a similar idea for AI. My LLM wiki is a repository of linked notes that an AI model can read and maintain. It can hold lasting context like decisions, project histories, and the reasons a plan changed. Whenever possible, the notes point back to the original evidence.

The model can consult the wiki in a later session. If I correct a note or a decision changes, the wiki can keep both the update and its source. I can open the files myself and see what would be available the next time I ask. This follows the approach described in [Andrej Karpathy’s LLM Wiki](https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f).

## Hands and feet · What the system can do

A teammate can take what they know and send a Slack message, email a customer, or do something else that moves the work forward. An AI system needs tools to do those things. The **harness** is the software around the model that manages the workflow, provides tools, and runs the calls the model requests within the access it has. It can also support the earlier steps, like searching for an email or opening a wiki page.

For example, I might let a workflow read a Slack channel and propose a reply. Posting a message calls for a separate tool and permission. I can let the system prepare the message, then review the channel, audience, and wording before it sends.

## How I would use it on a Monday morning

Imagine I’m getting ready for a fictional renewal call. I ask the AI to read the latest Gmail thread, check the account notes in the wiki, and use the last meeting transcript to identify anything we owe the customer. It finds a newer date in Gmail, flags an older date in the wiki, and drafts a Slack update for the internal team. I check the email, confirm the date, and decide whether to post the update and record the correction.

That’s where I’d start with almost any workflow. Pick one task you already do, give the AI a few sources you trust, and see whether it can produce something you can check. If the useful context will matter next week, save it with the evidence. Once you’re comfortable with what it reads and how it uses it, decide which actions you’re willing to give it.

<p class="editorial-note">AI assisted with drafting and cover art.</p>
