---
title: "n8n pricing: what the plans really cost per run"
seoTitle: "n8n Pricing: Cloud Plans vs Free Self-Hosting"
description: "n8n pricing as of December 2026: Starter, Pro and Business costs, what counts as an execution, when self-hosting is free, and the timer mistake that adds up."
category: tools
hub: automation
primaryKeyword: n8n pricing
secondaryKeywords: [n8n cost, how much does n8n cost, is n8n free, n8n cloud pricing, n8n starter plan, n8n pro plan, n8n business plan, n8n enterprise pricing, n8n free plan, n8n free trial, n8n self hosted cost, n8n self hosted free, n8n community edition, n8n executions explained, n8n execution limit, what counts as an n8n execution, n8n execution limit reached, n8n cloud vs self hosted, n8n price per month, n8n annual billing, n8n startup discount, n8n license for client work, n8n vs zapier pricing, n8n extra executions, n8n self hosted pricing, n8n community edition pricing, n8n pricing plans, n8n pricing in usd, n8n hosting cost]
geoKeywords: [n8n pricing in euros, n8n pricing in the US, n8n pricing in India, n8n pricing in the UK]
imageAlt: "n8n pricing shown as three choices on a card: Starter, Pro and self-hosted, with the n8n logo"
dek: "n8n pricing on the cloud starts at €24 a month, or €20 a month if you pay for a year. That buys 2,500 workflow runs. Pro costs €60 a month for 10,000 runs. The self-hosted Community Edition is free, but you pay for the server and look after it yourself."
takeaways:
  - "As of December 2026, n8n cloud costs €24 (Starter) or €60 (Pro) a month, and about 17% less on yearly billing."
  - You pay per run of a whole workflow. A run with 3 steps and a run with 30 steps both count once.
  - A schedule that fires every 15 minutes uses about 2,880 runs a month, which is already more than Starter allows.
  - Self-hosting is free to license, even for client work, as long as clients never get into your n8n.
  - When you reach the limit, new runs fail at once. They don't wait in a queue.
goal: email
emailList: weekly
emailOffer: Get the free AI starter kit
emailOfferText: Six free courses, tools to try, prompts to copy and a plan for your first week.
faq:
  - q: Is n8n free?
    a: The self-hosted Community Edition is free. n8n Cloud has a free trial with 1,000 executions and no credit card, but no permanent free plan on the pricing page as of December 2026.
  - q: What counts as an n8n execution?
    a: One full run of a workflow, however many steps it has. Runs started by a trigger, a webhook or a retry count. On paid plans, runs you start by hand in the editor don't count, and neither do failed runs.
  - q: What happens when I reach the n8n execution limit?
    a: Each new run fails straight away with the message "Execution limit reached". Your workflows stay switched on, and the count goes back to zero on the first day of the next calendar month.
  - q: Can I buy more executions without changing plan?
    a: Not on Starter. You move to Pro with 10,000, then to the 50,000 size of Pro. On that size with monthly billing you can add more yourself, at 2 euros, dollars or pounds per 1,000, plus tax.
  - q: Can I use free n8n for my clients?
    a: Yes, if only you and your team can open n8n. The licence FAQ allows paid consulting, and running workflows for clients on your own instance. Clients having access, or reselling n8n under your own brand, needs a separate agreement.
  - q: Why does the n8n Business plan cost so much more?
    a: It is a self-hosted plan for companies that need single sign-on, several environments and Git version control. It is not a bigger version of Pro, and it has fewer executions than the largest Pro size.
summary: "Count your runs before you pick a plan. Starter suits a handful of event-based workflows, Pro suits a small team, and self-hosting suits people who are happy to look after a server."
sources:
  - title: "Plans and pricing (n8n)"
    url: https://n8n.io/pricing/
  - title: "How can I add more workflow executions? (n8n Support)"
    url: https://support.n8n.io/article/can-i-add-more-executions
  - title: "Can you reset my executions? (n8n Support)"
    url: https://support.n8n.io/article/can-you-reset-my-executions
  - title: "Community edition features (n8n Docs)"
    url: https://docs.n8n.io/hosting/community-edition-features/
  - title: "License FAQ (n8n Docs)"
    url: https://docs.n8n.io/n8n-community-license/community-license/license-faq
published: 2026-12-25
status: published
---

n8n is a tool that connects your apps and runs jobs between them, such as "when a form comes in, check it, write a reply and save it". The price list is short. The part that surprises people is how fast one small timer can use up a month.

## How much does n8n cost?

n8n Cloud costs €24 a month for Starter and €60 a month for Pro. Paying for a year brings that down to €20 and €50 a month. These are the prices on [n8n's pricing page](https://n8n.io/pricing/) as of December 2026, before tax.

| Plan | Monthly billing | Yearly billing | Runs per month | Where it runs |
| --- | --- | --- | --- | --- |
| Community Edition | Free | Free | No plan limit | Your own server |
| Starter | €24 | €240 a year | 2,500 | n8n's servers |
| Pro | €60 | €600 a year | 10,000 | n8n's servers |
| Pro, larger size | €145 | €1,450 a year | 50,000 | n8n's servers |
| Business | €800 | €8,000 a year | 40,000 | Your own server |
| Enterprise | Ask sales | Ask sales | Custom | Either |

Every plan includes unlimited users, workflows and steps, and all the app connections. So the plans differ mostly in the number of runs and in the tools for teams.

The page lists prices in euros. Your card may show another currency, and tax is added in many countries.

## What counts as an execution in n8n?

An **execution** is one run of a whole workflow from start to end. n8n counts the run, not the steps inside it. A workflow with 30 steps costs the same as one with 3.

That is the big difference from tools that charge for each step. I compare the two ways of counting in [n8n vs Zapier](/blog/tools/n8n-vs-zapier).

According to [n8n's support pages](https://support.n8n.io/article/can-you-reset-my-executions), these count towards your limit:

- runs started by a schedule, an app event or a webhook (a web address that starts a workflow)
- retries
- error workflows, the ones that run when something else breaks

On paid plans these don't count: runs you start by hand in the editor, chat runs, sub-workflows called by another workflow, and runs that failed.

## How many executions will you use?

Multiply how often each workflow starts by 30 days. Do this before you look at the plans, because timers grow faster than most people guess.

| A schedule that runs | Runs in 30 days | Fits in |
| --- | --- | --- |
| Once a day | 30 | Starter |
| Every hour | 720 | Starter |
| Every 20 minutes | 2,160 | Starter, with little left over |
| Every 15 minutes | 2,880 | Pro |
| Every 5 minutes | 8,640 | Pro, with little left over |
| Every minute | 43,200 | The 50,000 size of Pro |

Look at the 15-minute row. One workflow that checks something four times an hour is enough to outgrow Starter, even when it finds nothing to do.

### A worked example

This is an example, so put in your own numbers. A small company wants three workflows:

1. A contact form that gets a reply, 12 times a day: 360 runs a month.
2. A daily sales summary: 30 runs a month.
3. A check for new orders every 10 minutes: 4,320 runs a month.

The total is 4,710 runs, so the company needs Pro at €60. Now change only the third workflow, so the shop sends n8n a message when an order arrives. With 15 orders a day that is 450 runs. The new total is 840, and Starter at €24 is enough.

One setting saves €36 a month, which is €432 a year.

## What does one run cost on each plan?

Pro is cheaper per run than Starter, but only if you use the runs. These numbers are my own division of the monthly prices above.

| Plan | Cost per 1,000 runs, if you use them all |
| --- | --- |
| Starter | €9.60 |
| Pro | €6.00 |
| Pro, 50,000 size | €2.90 |
| Business | €20.00 |

Business looks strange in this table, and that is the point. You don't buy it for the runs. You buy it for single sign-on, separate test and live environments, and version control with Git. If you don't know why you would need those, you don't need Business.

n8n offers companies with fewer than 20 employees a chance to apply for a startup plan with 50% off Business.

## Is self-hosted n8n really free?

Yes, the software is. The Community Edition has [almost everything in the full product](https://docs.n8n.io/hosting/community-edition-features/), and there is no monthly bill from n8n. You pay for a server and you spend your own time.

What you don't get is mostly about teams: single sign-on, sharing workflows and logins between users, team projects, environments, and version control. If you register with your email, n8n gives you a free key that adds folders and better debugging.

Be honest about the time. When you host it yourself, these jobs are yours:

- installing updates, including security updates
- making backups, and testing that they work
- keeping the login page and stored passwords safe
- noticing when it stops at two in the morning

As an example, say a server costs €10 a month and you spend one hour a month on it. If your hour is worth €30, the real cost is €40. That is more than Starter and less than Pro. With 40,000 runs a month, the same server looks like a bargain.

### Can you use free n8n for client work?

Yes, within limits. The [licence FAQ](https://docs.n8n.io/n8n-community-license/community-license/license-faq) allows you to charge for building workflows and to run them for clients on your own n8n. The line is access. If clients log in to your n8n, or you sell it as your own product, you need a different agreement. When your case is unclear, email n8n before you sign a contract.

## What happens when you reach the limit?

New runs fail immediately. They don't wait, and they don't start again by themselves later. Your workflows still look active, so it is easy to miss.

The count starts again on the first day of the calendar month, not on your billing date. n8n also says it can reset the count once for free, for customers on the trial, Starter and the 10,000 size of Pro. Upgrading takes effect at once, but you have to retry the failed runs yourself.

If a missed run would cost you a customer, check your usage in the third week of the month.

## Which n8n plan should you choose?

| You are | Start with |
| --- | --- |
| Trying n8n for the first time | The free cloud trial, 1,000 runs, no card |
| One person with a few event-based workflows | Starter, monthly |
| A small team, or anything that checks every few minutes | Pro |
| Comfortable with servers, or running a lot of volume | Community Edition |
| A company that needs single sign-on and environments | Business or Enterprise |

I would pay monthly for the first two months, even though it costs more. Your real number of runs is only a guess until the workflows are live.

n8n is not the best choice for everyone. If you want to connect two apps once and never think about it again, a simpler tool is kinder. And if nobody on your team likes fixing things, plan for help from the start.

## What to do next

Write down each workflow you want and how often it starts. Multiply by 30, add them up, and add a quarter for growth. Then [start the free trial on n8n's site](partner:n8n) and build the smallest one first. If you are new to the idea, read [what an AI agent is](/blog/learn/what-is-an-ai-agent) before you add AI steps, because those have their own costs. My [email assistant tutorial](/blog/tutorials/n8n-ai-email-assistant) is a good first project.

If you want to know what a finished setup costs when somebody else builds it, read [what AI automation costs](/labs/guides/ai-automation-cost).
