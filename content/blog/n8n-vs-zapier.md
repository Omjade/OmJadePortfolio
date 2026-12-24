---
title: "n8n vs Zapier: same workflow, three very different bills"
seoTitle: "n8n vs Zapier: Pricing, Limits and How to Choose"
description: "n8n vs Zapier compared with one real workflow: how executions, tasks and Make credits are counted, what 1,000 runs cost in December 2026 and which to pick."
category: tools
hub: automation
primaryKeyword: n8n vs zapier
secondaryKeywords: [zapier vs n8n, n8n vs make, make vs zapier, n8n vs zapier vs make, n8n pricing, zapier pricing, make pricing, n8n execution meaning, what is a zapier task, make credits explained, zapier task calculator, is n8n cheaper than zapier, is n8n free, n8n self-hosted vs cloud, n8n cloud pricing, zapier free plan, make free plan, zapier alternatives, best automation tool for small business, no-code automation tools, ai by zapier cost, zapier ai steps tasks, n8n ai workflow, n8n for beginners, zapier for beginners]
geoKeywords: [n8n vs Zapier in Europe, n8n vs Zapier in Germany, n8n vs Zapier in India, n8n vs Zapier in the UK]
imageAlt: "n8n vs Zapier: the two logos side by side, with the Make logo in the corner"
dek: "In n8n vs Zapier, the bill decides for many people. n8n counts one execution for a whole workflow run, however many steps it has. Zapier counts one task for each successful action. Choose Zapier for short, simple automations and n8n for long workflows, AI steps or your own server."
takeaways:
  - "n8n bills whole runs, Zapier bills successful actions, and Make bills almost every module, including the trigger."
  - "In the example here, 1,000 runs use 1,000 n8n executions, 4,000 to 8,000 Zapier tasks or 5,000 Make credits."
  - AI by Zapier steps use 1, 3 or 5 tasks depending on the model tier, and new steps on paid plans start at 5.
  - n8n can run on your own server with the free Community edition. Zapier and Make are cloud services.
  - For a two-step automation, Zapier is often the quickest to set up and may be free.
goal: email
emailList: weekly
emailOffer: Get the free AI starter kit
emailOfferText: Six free courses, tools to try, prompts to copy and a plan for your first week.
faq:
  - q: Is n8n cheaper than Zapier?
    a: Usually, when a workflow has several actions and runs often, because n8n counts the run and not the steps. For one or two actions a few times a day, Zapier's free plan can be enough. Count your own actions before you decide.
  - q: Is n8n really free?
    a: The self-hosted Community edition runs without a licence key and is free. You still pay for the server and spend time on updates and backups. n8n Cloud is paid after a free trial.
  - q: Is Zapier easier than n8n for beginners?
    a: For a simple link between two apps, I think so. Zapier hides more of the technical detail. n8n shows you the data in each step, which takes longer to learn and helps when something breaks.
  - q: Does a Zapier trigger count as a task?
    a: No. Zapier says triggers, filters, paths, formatting and failed actions don't use tasks. Each successful action uses one, with other rates for products such as AI by Zapier.
  - q: What happens when I run out of tasks, credits or executions?
    a: "Zapier stops at your limit unless pay-per-task billing is on. Make stops scenarios until you add credits. n8n's price table lists overage fees on Starter and Pro as capped, without an amount, so ask before you rely on it."
  - q: Can I move my Zaps to n8n?
    a: Plan to rebuild them by hand. The idea of trigger and actions is the same, but the steps and field names differ. Move one workflow, run both for a week with the old one switched to a test destination, then stop the old one.
  - q: Which is better for AI agents, n8n or Zapier?
    a: "n8n gives you more control over the model, the tools and the instructions, and a long agent run is still one execution. Zapier is quicker if the agent mainly needs common business apps. Both leave you to pay for heavy AI use in some way."
summary: "Count the successful actions in your busiest workflow, multiply by the runs in a month, and compare the three units. Then build that one workflow in your first choice before you move anything else."
sources:
  - title: "n8n plans and pricing (n8n)"
    url: https://n8n.io/pricing/
  - title: "Understand executions (n8n Docs)"
    url: https://docs.n8n.io/build/understand-workflows/understand-executions
  - title: "Plans and pricing (Zapier)"
    url: https://zapier.com/pricing
  - title: "How is task usage measured in Zapier? (Zapier Help)"
    url: https://help.zapier.com/hc/en-us/articles/8496196837261-How-is-task-usage-measured-in-Zapier
  - title: "AI by Zapier model tier pricing (Zapier Help)"
    url: https://help.zapier.com/hc/en-us/articles/46425475442829-AI-by-Zapier-model-tier-pricing
  - title: "Pricing (Make)"
    url: https://www.make.com/en/pricing
  - title: "How features use credits (Make Help Center)"
    url: https://help.make.com/how-features-use-credits
published: 2026-12-25
status: published
---

Both tools do the same basic job. Something happens in one app, and work gets done in others. The surprise comes later, on the invoice, because each company counts that work in its own way.

So let's take one workflow, count it three times and see what happens.

## What is the difference between n8n and Zapier?

Zapier is a cloud service that links common apps with very little setup. n8n is an automation tool with more control, which you can use in the cloud or run on your own server. Make, a third option, sits between them with a visual builder.

| | n8n | Zapier | Make |
| --- | --- | --- | --- |
| You pay for | Executions: whole workflow runs | Tasks: successful actions | Credits: most module actions |
| Free option | Community edition on your own server, plus a cloud trial | 100 tasks a month, one action per Zap | 1,000 credits a month, 2 active scenarios |
| First paid plan | €20 a month for 2,500 executions, billed yearly | $19.99 a month for 750 tasks, billed yearly | $9 a month for 5,000 credits |
| Your own server | Yes | No | No |
| Fits best | Long workflows, AI steps, custom logic | Short links between popular apps | Visual flows with branches |

Prices are from the [n8n](https://n8n.io/pricing/), [Zapier](https://zapier.com/pricing) and [Make](https://www.make.com/en/pricing) pricing pages in December 2026. n8n's page showed euros, and yours may appear in another currency. Paid monthly, the first Zapier plan is $29.99. Make's page has a yearly discount and doesn't say clearly which billing the $9 belongs to, so look at the checkout.

## How do executions, tasks and credits work?

An execution is one run of a workflow, a task is one successful action, and a credit is usually one module doing its job once. The exceptions decide your bill, so here they are side by side.

| What happens | n8n | Zapier | Make |
| --- | --- | --- | --- |
| The workflow starts with new data | 1 execution for the whole run | 0 tasks | 1 credit |
| It checks and finds nothing new | 0 | 0 | 0 |
| A normal action, such as adding a row | Included | 1 task | 1 credit |
| Filter or branch | Included | 0 | 0 |
| An action that fails | Included | 0 | Check your run history |
| An AI step | Included, but you pay the model company | 1, 3 or 5 tasks, more with tools | 1 credit with your own AI key, more with Make's AI |
| A test in the editor | 0 | 0 | Check your run history |

The rules come from [n8n's docs](https://docs.n8n.io/build/understand-workflows/understand-executions), [Zapier's help page](https://help.zapier.com/hc/en-us/articles/8496196837261-How-is-task-usage-measured-in-Zapier) and [Make's credit guide](https://help.make.com/how-features-use-credits). n8n also doesn't count sub-workflows or error workflows.

AI steps need extra attention. In Zapier, [new AI steps on paid plans start on the Premium tier](https://help.zapier.com/hc/en-us/articles/46425475442829-AI-by-Zapier-model-tier-pricing), which uses 5 tasks each time. If the AI only sorts messages into three groups, the Standard tier at 1 task may be plenty.

## What does the same workflow cost on each?

In this example 1,000 runs a month fit in the first paid plan of n8n and Make, while Zapier needs a larger one. The numbers are an example, so use your own.

The workflow handles a new enquiry from a website form:

1. **Trigger:** a new form entry arrives.
2. **AI step:** sort it as sales, support or spam.
3. **Action:** add a row to a sheet.
4. **Action:** create a contact in the CRM.
5. **Action:** send a message to the team chat.

| For 1,000 enquiries a month | Units per run | Units per month | Plan that fits |
| --- | --- | --- | --- |
| n8n Cloud | 1 execution | 1,000 | Starter, €20, with 1,500 executions to spare |
| Zapier, AI step on Standard or your own key | 4 tasks | 4,000 | 5,000 tasks, $89 |
| Zapier, AI step on Premium | 8 tasks | 8,000 | 10,000 tasks, $129 |
| Make, with your own AI key | 5 credits | 5,000 | Make Plan, $9, with nothing to spare |

The n8n and Zapier prices are per month on yearly billing. On monthly billing, Zapier asks $133.50 and $193.50 for those two sizes.

Two honest corrections to this table. With n8n, and wherever you bring your own key, the AI company sends you a separate bill for the model. And Make has no room left here: one extra step or a busy week and the scenario stops until you buy credits.

### When does n8n lose?

n8n loses its advantage when workflows are short and run very often. Suppose 9,000 events a month each trigger one action. That is 9,000 executions on n8n, so you need Pro at €50. On Make it is 18,000 credits, and on Zapier 9,000 tasks. The gap is much smaller than in the first example, and n8n's Starter plan is no longer enough.

Now turn it around. A report that runs once a day and updates 200 rows is about 30 executions a month on n8n. If each row is its own action, Zapier counts up to 200 tasks a day, or about 6,000 a month.

### Count your own workflow

Copy this and fill it in for your busiest automation:

> Runs a month: ____
> Successful actions in one run, without the trigger, filters and formatting: ____
> AI steps in one run, and their tier (1, 3 or 5): ____
>
> n8n = runs
> Zapier = runs × (actions + AI tasks)
> Make = runs × (actions + AI steps + 1 for the trigger)

If a step repeats for each item in a list, multiply by the number of items for Zapier and Make. This is the line people forget.

## n8n vs Make: which one is better?

Make is better when you want a visual cloud tool at a low starting price. n8n is better when runs have many steps, you need custom code or you want to host it yourself.

With Make, every extra module adds a credit to every run, so a ten-module scenario costs about twice as much as a five-module one. With n8n the price stays the same when you add steps. That changes how you build: on Make you try to save modules, and on n8n you can add a check or a log without thinking about it.

Make also limits its free plan to 2 active scenarios and a check every 15 minutes. That is a fair place to learn. If you read about Core, Pro and Teams plans in older posts, or in Make's own FAQ, note that the price table in December 2026 shows only Free, Make Plan and Enterprise.

## Is self-hosted n8n worth it?

Self-hosting is worth it if someone on your side can look after a server. [Without a licence key, n8n runs as the free Community edition](https://docs.n8n.io/hosting/), so there is no charge for each run.

You take on the rest: updates, backups, security and the evening when it stops working. If an hour of your time costs more than the €20 cloud plan, do the calculation before you call it free. Don't confuse this with n8n's Business plan. That is also self-hosted only, but it costs €667 a month on yearly billing.

There is a reason beyond money, and it matters in Europe. [n8n says](https://n8n.io/pricing/) its cloud stores data in Frankfurt, Germany, and self-hosted data stays where you put it. If you handle customer data under GDPR, that makes one question easier. You still have to check every app and AI model you connect.

## Which one should you choose?

| Your situation | Start with |
| --- | --- |
| Two apps, one action, a few runs a day | Zapier Free |
| Your team is not technical and needs it to work this week | Zapier |
| You like seeing the flow and want a low price | Make |
| Five or more steps, or lists of items | n8n |
| [AI agents](/blog/tutorials/how-to-build-an-ai-agent) with your own tools and instructions | n8n |
| Data must stay on your server | n8n, self-hosted |
| An app that only one of the three supports | That one |

That last row beats everything above it. Before you compare prices, search all three app lists for the tools you use, and check that the exact action you need is there.

### Who should not switch?

If your Zaps work and cost you $20 to $30 a month, moving them is rarely worth a weekend. Switch when the bill grows faster than the business, or when you need something Zapier can't do. If nobody has time to learn n8n, the cheaper plan can easily become the more expensive one.

## How can you test them in one evening?

Build the same small workflow in two tools and compare how it feels to fix a mistake. n8n Cloud and Zapier's paid features both have trials that need no card.

1. Choose a real automation with two or three actions and use test data.
2. Build it in both tools. Note the minutes.
3. Run it ten times, then open the usage page and compare the count with your calculation.
4. Break it on purpose: rename a column in the sheet. See how quickly you find the problem.
5. Ask a colleague to change one step without your help.

Steps 4 and 5 tell you the most, because you build a workflow once and look after it for years.

If you want something ready to build, follow this [n8n tutorial for an AI email assistant](/blog/tutorials/n8n-ai-email-assistant). For ideas, see [ten tasks a small business can hand over first](/blog/business/ai-for-small-business). When a workflow should start making its own decisions, read [what an AI agent is](/blog/learn/what-is-an-ai-agent). And if you'd rather have it built for you, this guide explains [what AI automation costs](/labs/guides/ai-automation-cost).
