---
title: An evidence check for an LLM wiki
description: A worked example of how a wiki can handle a changed decision and keep a traceable record of what came before.
order: 1
kind: Knowledge systems · Synthetic example
---

## The problem

A wiki can keep recording new information while still surfacing a decision that someone has since changed. I wanted an example that a reviewer could check in a minute by comparing two source records to the proposed wiki entry.

## The approach

Record the decision, when it applies, and where it came from. Keep the original decision linked for historical questions. If the newer message is only a proposal, keep both records and ask what was confirmed.

<details id="source-records">
<summary>Inspect the synthetic source records</summary>
<ul>
<li><strong>Source A, 2 June.</strong> An implementation lead confirms the onboarding pilot is set for 12 June.</li>
<li><strong>Source B, 5 June.</strong> The same lead confirms that the pilot is moving to 19 June and supersedes the 12 June date.</li>
</ul>
</details>

## The worked output

> **Current pilot date:** 19 June, confirmed 5 June. Source B supersedes Source A.
>
> **Historical record:** 12 June was the confirmed date as of 3 June, per Source A.

A reviewer can check three things. The current answer points to Source B, a historical answer for 3 June points to Source A, and the wiki keeps the earlier record available. The example demonstrates how the same wiki can answer both questions from the available evidence.

[Read the article on AI and memory](/writing/a-human-way-to-think-about-ai/#memory--what-the-next-session-can-pick-up)
