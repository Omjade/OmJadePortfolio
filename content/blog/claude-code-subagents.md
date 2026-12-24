---
title: "Claude Code subagents: when they help and what they cost"
seoTitle: "Claude Code Subagents: When to Use Them and the Cost"
description: "What Claude Code subagents are, when they help, when they waste money, a worked cost example with current prices, and one complete subagent file to copy."
category: build-in-public
hub: vibe-coding
primaryKeyword: claude code subagents
secondaryKeywords: [what are claude code subagents, claude subagents, how to create a subagent in claude code, claude code subagents examples, claude code agents folder, claude code custom agents, claude code subagent cost, claude code subagents token usage, when to use subagents, claude code parallel agents, claude code explore agent, claude code code reviewer agent, subagent description, claude code subagent model, claude code haiku subagent, claude code fork, claude code subagents vs skills, claude code subagents vs agent teams, claude code background agents, claude code subagent tools, claude code subagents best practices, can subagents spawn subagents, multi agent coding]
geoKeywords: [Claude Code subagents guide in English, Claude Code subagents for developers in India, Claude Code subagents for agencies in the UK]
imageAlt: "Claude Code subagents: a main session with helpers for research, tests and review"
dek: "Claude Code subagents are helpers that Claude starts for one job. Each has its own context, its own instructions and often fewer tools, and it returns a short report. Use them for noisy work, parallel research and fresh reviews. For a small fix they cost more than doing the work directly."
takeaways:
  - "A subagent starts with an empty context, so it doesn't know what you discussed."
  - "The savings come mostly from a cheaper model and a short report, not from the helper itself."
  - "Only a name and a description are required in a subagent file. The description decides when Claude uses it."
  - "Give a reviewer reading tools only. Then it can't change your files."
goal: product
emailList: weekly
emailOffer: Get the free AI starter kit
emailOfferText: Six free courses, tools to try, prompts to copy and a plan for your first week.
faq:
  - q: "How many subagents can run at the same time?"
    a: "On a computer with more than 4 GB of memory, the limit is 64 at once, as of December 2026. That is a technical limit and no target. Every helper uses your allowance, and somebody has to read and combine the reports. Two or three with clearly separate jobs is a sensible start."
  - q: "Can a subagent start its own subagents?"
    a: "Yes, up to three layers below the main conversation by default. It is rarely needed. To prevent it for one helper, leave Agent out of its tools list."
  - q: "What is the difference between a subagent and a skill?"
    a: "A skill is a set of instructions that Claude loads into the current conversation. A subagent works in a separate conversation and sends back a report. Use a skill when you want to follow along and steer, and a subagent when you only need the result."
  - q: "What is a fork in Claude Code?"
    a: "A fork is a subagent that starts with a copy of your whole conversation. It is useful when the helper needs everything you have discussed. You can start one yourself with /subtask, followed by the job."
  - q: "Do subagents see my CLAUDE.md?"
    a: "Your own subagents do, along with the task Claude writes for them. The built-in Explore and Plan helpers start without it, which keeps them quick. Your chat history is not passed on, unless the helper is a fork."
  - q: "Do I have to write the file by hand?"
    a: "No. Describe the helper you want and ask Claude to save it in .claude/agents. Then open the file and check three things: the description, the list of tools and the model."
summary: "Let Claude do small jobs directly. Create a subagent when the same noisy or independent job comes back again and again, give it few tools, a small model and a fixed report format."
sources:
  - title: "Create custom subagents (Claude Code Docs)"
    url: https://code.claude.com/docs/en/sub-agents
  - title: "Pricing (Claude Platform Docs)"
    url: https://platform.claude.com/docs/en/about-claude/pricing
  - title: "Best practices for Claude Code (Claude Code Docs)"
    url: https://code.claude.com/docs/en/best-practices
  - title: "How and when to use subagents in Claude Code (Claude blog)"
    url: https://claude.com/blog/subagents-in-claude-code
  - title: "Manage costs effectively (Claude Code Docs)"
    url: https://code.claude.com/docs/en/costs
published: 2026-12-25
status: published
---

You ask a colleague to read a 60-page report and tell you the three problems in it. You get three sentences, and your desk stays clear. That is a subagent on a good day.

On a bad day, you send someone to another building to ask what time it is. This guide is about telling the two apart, with the prices worked out.

## What are Claude Code subagents?

Claude Code subagents are separate AI helpers that Claude can start for one task inside your session. **Claude Code** is Anthropic's coding agent ([start here](/blog/tutorials/how-to-use-claude-code) if it is new to you). A subagent gets its own instructions, its own set of tools and its own **context**, which is the text the model can see while it works.

When the helper is finished, only its report comes back to your conversation. The files it opened and the output it read stay behind.

This also means it starts from zero. It doesn't know what you and Claude discussed an hour ago. Claude writes it a short task, and whatever isn't in that task is missing. For the wider idea, see [what an AI agent is](/blog/learn/what-is-an-ai-agent).

### Which subagents are built in?

You may already use them without noticing, because Claude can start them by itself:

- **Explore** searches and reads your project. It has no editing tools.
- **Plan** studies the code to prepare a plan. It can't use the editing tools either.
- **General-purpose** can read and change things, for longer jobs with several steps.

You can add your own for jobs that keep coming back.

## When do subagents help?

They help when a job is noisy, independent or needs fresh eyes. In all three cases you want the result and not the way to it.

| Situation | Why a subagent fits | What to say |
| --- | --- | --- |
| Long output, such as a log or a full test run | The noise stays out of your chat | "Use a subagent to run the tests and report only the failures" |
| Questions that don't depend on each other | They can run side by side | "Research the login, the database and the emails with separate subagents" |
| A review of finished work | It hasn't seen the reasons, so it isn't already convinced | "Have a subagent check this change against the plan" |
| A job that must not edit anything | You can take away the editing tools | A reviewer with reading tools only |

Anthropic's own article gives a [rough signal](https://claude.com/blog/subagents-in-claude-code): think about a helper when a task means exploring ten or more files, or has three or more independent parts.

## When do subagents waste money?

They waste money when the job is small, when each step depends on the last one, or when you hope for a smarter answer. The [best practices page](https://code.claude.com/docs/en/best-practices) is clear about the last point. By default, the helper runs on the same model or a smaller one, so you get speed or a second view, but no better brain.

- **A quick fix.** The helper has to find and read what Claude already knew.
- **A chain of steps.** If step two needs everything from step one, a summary in between loses details.
- **Two helpers in one file.** Their edits collide.
- **Work with a lot of back and forth.** Stay in the main conversation, where you can steer.

## What do Claude Code subagents cost? A worked example

A subagent sends its own requests to the model, and they count against the same usage as your main conversation. Whether it saves money depends on three things: how much noise it keeps away, how long your session continues, and which model it uses.

Here is an **example with made-up sizes** and [real API prices from December 2026](https://platform.claude.com/docs/en/about-claude/pricing). Put your own numbers in.

| Price per million tokens | Claude Opus 5.6 | Claude Haiku 5.5 (prompts up to 100,000 tokens) |
| --- | --- | --- |
| Reading new text (5-minute cache write) | $5.00 | $0.125 |
| Reading the same text again (cache read) | $0.20 | $0.01 |
| Writing an answer | $20.00 | $0.50 |

A **token** is a piece of a word, and it is the unit you pay for. The cache matters because every new request sends the conversation again, at the low "again" price while the cache is still warm.

### Job A: read a 40,000-token log

Your session runs on Opus and continues for 20 more requests afterwards. The helper needs 15,000 tokens of starting text, makes four requests and writes a report of 1,000 tokens.

| Way | How it adds up | Total |
| --- | --- | --- |
| In the main conversation | Read once $0.20, then carried along 20 times $0.16 | $0.36 |
| Subagent on Opus | Read 55,000 tokens $0.275, repeats $0.033, report $0.02, report in your chat $0.009 | $0.34 |
| Subagent on Haiku | The same steps at Haiku prices $0.009, report in your chat $0.009 | $0.02 |

Look at the first two lines. On the same model, the helper saves almost nothing. The chat stays tidy, which is worth something, but the bill is nearly equal. The big difference comes from the smaller model.

### Job B: a question about one short file

The file has 500 tokens. In the main conversation, reading it and carrying it along for 20 requests costs about half a cent. An Opus helper first loads its 15,000 tokens of starting text, and the same answer costs about 9 cents. That is roughly 19 times more, and you wait longer.

The example assumes that the cache stays warm, and it leaves out small items, such as the message that starts the helper. With a monthly plan you don't pay these amounts one by one, but the same work uses up your limits. `/usage` shows how much of your recent use came from subagents.

## How do you create a subagent?

A subagent is one Markdown file with a few settings at the top. Put it in `.claude/agents/` to share it with the project, or in `~/.claude/agents/` to have it in all your projects.

1. Ask Claude to write the file, or create it yourself.
2. Keep `name` and `description`. Both are required.
3. List the few tools it needs under `tools`. If you leave the line out, it gets every tool a subagent may use.
4. Choose a `model`. Without this line, your own subagents run on the same model as your conversation.
5. Write the instructions below the settings, and end with the format of the report.

### A complete example file

The repo for this site has a rule that numbers must be true and that new posts stay drafts until a person approves them. This is the helper I would write for that job. Save it as `.claude/agents/post-reviewer.md`:

```markdown
---
name: post-reviewer
description: Checks one blog draft in content/blog against the house rules. Use after a draft is written, before it goes to a person for approval.
tools: Read, Grep, Glob
model: haiku
maxTurns: 15
---

You review one blog draft. You did not write it and you can't edit it.

1. Read AGENTS.md for the house rules, then read the draft you were given.
2. List every number, price, date and quote with no link beside it.
3. List internal links that don't match a page or a live post in this repo.
4. List sentences that break a house rule, and name the rule.

Report at most 10 findings, most serious first, one line each:
line number, the problem, the smallest fix.
Leave out matters of taste. If you find nothing, say "No problems found"
and name the checks you did.
```

The file follows the [fields in the current documentation](https://code.claude.com/docs/en/sub-agents). Treat it as a starting point and try it on a draft with mistakes you put in on purpose. If it misses them, change `model` to `sonnet` and compare.

### Why is it written this way?

- **The description says when.** Claude reads it to decide whether to use the helper. "Helps with content" is too vague to be chosen at the right moment.
- **Three reading tools.** It can't edit the draft, even if a sentence in the draft tells it to.
- **`maxTurns` is a brake.** The helper stops after 15 rounds instead of wandering through the project.
- **The report is limited.** Ten short lines come back, so your main conversation stays small.
- **It may find nothing.** Without that permission, a reviewer tends to invent small complaints.

### How do you start it?

Name it in a normal sentence: "Use the post-reviewer subagent on content/blog/my-draft.md". Or type `@` and choose it from the list, which makes sure that this helper gets the job. Claude Code usually notices a new file within a few seconds. If it doesn't, restart the session.

By default it works in the background, and you can keep typing. `/tasks` shows which helpers are running and on which model.

## Subagents vs forks vs agent teams: what is the difference?

| | Subagent | Fork | Agent team |
| --- | --- | --- | --- |
| Starts with | A short task | Your whole conversation | A task and its own session |
| Good for | Separate, clear jobs | Jobs that need all the background | Several workers who must talk to each other |
| Model | You choose | The same as your conversation | You choose |
| Cost | Depends on model and size | First request reuses your cache | High |

Agent teams are still experimental and switched off by default. Anthropic's [cost page](https://code.claude.com/docs/en/costs) says they use about seven times more tokens than a normal session when the teammates work in plan mode. You may see that number quoted for subagents, but it is about teams.

## What are the common mistakes?

1. **Too many helpers.** Ten specialists with similar descriptions make it hard for Claude to pick one. Start with one.
2. **No report format.** Without one, you get a long essay back, and the space you saved is gone.
3. **Missing background.** "Check the change we discussed" means nothing to a helper that wasn't there. Name the file, the goal and the limits.
4. **All tools for everyone.** A reviewer with Bash can still change files through commands.
5. **Trusting the report blindly.** It is a summary by an AI. Open one or two of the findings and check them yourself.
6. **A big model for simple work.** Collecting file names or checking links doesn't need Opus.

## Do you need your own subagents at all?

Maybe not. The project behind this site has no custom subagent file in its public repo, and it got built. Claude already uses its built-in helpers when they fit. Write your own when you notice that you explain the same side job for the third time.

If you are still choosing between assistants, start with [ChatGPT vs Claude vs Gemini vs Perplexity](/blog/tools/chatgpt-vs-claude-vs-gemini-vs-perplexity). If you want agents for business work and not for code, [this guide to agent costs](/labs/guides/ai-agent-cost) explains what drives the price. And to swap subagent files with other people, join the [Modern AI Society community](/community).
