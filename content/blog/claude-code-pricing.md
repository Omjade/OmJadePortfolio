---
title: "Claude Code pricing: plans, API costs and real limits"
seoTitle: "Claude Code Pricing: Plans, API Costs and Limits"
description: "Claude Code pricing as of December 2026: Pro, Max, Ultra, Team and API costs, how the limits work, a worked cost example and a small script to run yourself."
category: tools
hub: vibe-coding
primaryKeyword: claude code pricing
secondaryKeywords: [claude code cost, how much does claude code cost, is claude code free, claude code pro plan, claude code max plan, claude ultra plan, claude code limits, claude code usage limits, claude code weekly limit, claude code 5 hour limit, claude code api pricing, claude code api vs subscription, claude pro vs max, claude max vs ultra, claude code team pricing, claude code enterprise pricing, claude code usage credits, claude code token usage, claude code usage command, reduce claude code cost, claude opus 5.6 pricing, claude sonnet 5.6 pricing, prompt caching cost, which claude plan for claude code, claude code cost per month]
geoKeywords: [claude code pricing in India, claude code pricing in the UK, claude code pricing in Canada, claude code pricing in Australia]
imageAlt: "Claude Code pricing options on a card: subscription, pay as you go and team seats, with the Claude logo"
dek: "Claude Code pricing starts at $20 a month with Claude Pro, or $17 a month if you pay for a year. Max costs $100 and Ultra costs $200. You can also skip the subscription and pay per token through the API. The Claude Free plan does not include Claude Code."
takeaways:
  - "As of December 2026, Claude Code is included in Pro ($20), Max ($100), Ultra ($200), Team and Enterprise, but not in Free."
  - Subscriptions limit how much you can use in a window of time. The API has no plan limit of that kind, but every token is billed.
  - Prompt caching is the biggest reason an API session costs a few dollars and not many more.
  - An ANTHROPIC_API_KEY on your computer can make Claude Code bill the API while you also pay for a plan.
  - Start on Pro, check /usage for two weeks, and move up only if the limits stop real work.
goal: email
emailList: weekly
emailOffer: Get the free AI starter kit
emailOfferText: Six free courses, tools to try, prompts to copy and a plan for your first week.
faq:
  - q: Is Claude Code free?
    a: Not with the Claude Free plan. You need Pro, Max, Ultra, Team or Enterprise, or an Anthropic Console account with paid API credit. The smallest API credit purchase is $5, as of December 2026.
  - q: How much does Claude Code cost per month for one person?
    a: "A single subscription is $20, $100 or $200 a month as of December 2026. On the API it depends on your work. Anthropic says the average in companies is $150 to $250 per developer per month."
  - q: Can I use Claude Code with an API key and no subscription?
    a: Yes. Sign in with an Anthropic Console account and you pay for the tokens you use. This suits people who code a few days a month, and automated jobs.
  - q: What happens when I hit the Claude Code limit?
    a: You wait for the reset, move to a bigger plan, or turn on usage credits, which are billed at standard API rates. You control usage credits in your Claude settings, including a monthly cap.
  - q: Does using Claude in the browser reduce my Claude Code limit?
    a: Yes. Claude and Claude Code share the same usage limits on a subscription. A long afternoon of chats leaves less for coding.
  - q: Is there a yearly discount on Claude Max or Ultra?
    a: No. As of December 2026 both are monthly only. The yearly discount for one person is on Pro, at $200 paid up front.
  - q: Do the API credits that come with Max pay for Claude Code?
    a: No. Max includes $100 and Ultra $200 in monthly API credits, but Anthropic says they do not cover Claude Code. They are for apps and agents you build on the Claude API.
summary: "Pick Pro if you are starting, the API if you code only now and then, and Max or Ultra when /usage shows that you keep running out. Put your own numbers in the script before you pay for a bigger plan."
sources:
  - title: "Plans and pricing (Claude)"
    url: https://claude.com/pricing
  - title: "Pricing (Claude Platform Docs)"
    url: https://platform.claude.com/docs/en/about-claude/pricing
  - title: "Manage costs effectively (Claude Code Docs)"
    url: https://code.claude.com/docs/en/costs
  - title: "Use Claude Code with your Pro, Max, or Ultra plan (Claude Help Center)"
    url: https://support.claude.com/en/articles/11145838-use-claude-code-with-your-pro-max-or-ultra-plan
  - title: "What is the Ultra plan? (Claude Help Center)"
    url: https://support.claude.com/en/articles/17728952-what-is-the-ultra-plan
  - title: "API credits for Max, Ultra, and Team plans (Claude Platform Docs)"
    url: https://platform.claude.com/docs/en/about-claude/api-credits-for-subscribers
  - title: "Holiday 2026 usage promotion (Claude Help Center)"
    url: https://support.claude.com/en/articles/19096155-holiday-2026-usage-promotion
  - title: "How Claude Code uses prompt caching (Claude Code Docs)"
    url: https://code.claude.com/docs/en/prompt-caching
published: 2026-12-25
status: published
---

Claude Code is Anthropic's coding agent: you describe a change, and it reads your project, edits the files and runs commands. The price is easy to find. Working out which way of paying is cheapest for you takes a small calculation, and that is what this guide is for.

## How much does Claude Code cost?

Claude Code costs from $20 a month on a subscription, or whatever you use on the API. These are the prices on [Claude's pricing page](https://claude.com/pricing) as of December 2026, before tax.

| Plan | Price | Usage | Good fit |
| --- | --- | --- | --- |
| Free | $0 | Claude Code not included | Trying Claude in chat |
| Pro | $20 a month, or $200 for a year | The base amount | Learning, side projects |
| Max | $100 a month | 5 times Pro, per five hours and per week | Coding most days |
| Ultra | $200 a month | 10 times Pro per week, no five-hour limit once verified | Long or parallel sessions |
| Team, standard seat | $25 a month, or $20 on yearly billing | More than Pro | Small teams, 2 seats or more |
| Team, premium seat | $125 a month, or $100 on yearly billing | 5 times a standard seat | The heavy users in a team |
| Enterprise | $20 a seat, 20 seats or more, plus usage at API rates | Billed by use | Larger companies |

The yearly Pro price works out at about $17 a month. Tax comes on top in places that charge VAT or GST, so the number on your card can be higher than the one on the page.

If you read an older guide that mentions "Max 20x", that plan is [now called Ultra](https://support.claude.com/en/articles/17728952-what-is-the-ultra-plan). Notice that Ultra costs twice as much as Max and gives twice the weekly usage. What you really gain is the missing five-hour limit.

## How do the Claude Code limits work?

A subscription gives you two limits: one that resets every five hours and one that resets every week. Claude in the browser, the desktop app and Claude Code [all draw from the same allowance](https://support.claude.com/en/articles/11145838-use-claude-code-with-your-pro-max-or-ultra-plan).

Anthropic publishes the plans as multiples of Pro. Its pricing and help pages don't say how many tokens or messages Pro includes, so treat any blog that gives you an exact number with care. How fast you reach the limit depends on the model, the length of the session and the size of your project.

Three details are easy to miss:

- **Fable is different.** Fable is Anthropic's most expensive model family. On Pro you pay for it with usage credits. On Max and Ultra it can use up to half of your weekly limit.
- **Ultra needs a verified account.** Verification is automatic, based on your account and payment history. Until then a temporary five-hour limit applies.
- **A holiday offer runs until 3 January 2027.** Until then, usage on paid plans [counts half](https://support.claude.com/en/articles/19096155-holiday-2026-usage-promotion) towards the limits for accounts created before 21 December 2026. Don't judge your plan by this fortnight.

### What are usage credits?

Usage credits are prepaid money that lets you keep working after a plan limit, billed at standard API rates. You switch them on or off in Settings, under Usage, and you can set a monthly cap. If you want a fixed bill, leave them off.

## What does Claude Code cost on the API?

On the API you pay for tokens. A token is a small piece of text, often a part of a word, that the model reads or writes. Prices are per million tokens, and output costs more than input.

| Model | Input | Cache write (5 min) | Cache read | Output |
| --- | --- | --- | --- | --- |
| Claude Opus 5.6 | $4 | $5 | $0.20 | $20 |
| Claude Sonnet 5.6 | $2 | $2.50 | $0.10 | $10 |
| Claude Fable 5.2 | $8 | $10 | $0.20 | $40 |

These rates come from [Anthropic's API pricing page](https://platform.claude.com/docs/en/about-claude/pricing) in December 2026. New accounts get no free API credit, and the smallest purchase is $5.

The cache columns matter more than they look. Claude Code sends the whole conversation again with every request, because the model remembers nothing between requests. **Prompt caching** means the part that hasn't changed is read from storage at a much lower price. On Opus 5.6 a cached token costs one twentieth of a normal input token.

## A worked example: subscription or API?

Here is an example session. The numbers are made up to show the method, so replace them with your own. Imagine an hour or two of steady work:

- 150,000 tokens written to the cache (files, instructions, new messages)
- 2.5 million tokens read from the cache across all the requests
- 25,000 tokens of output
- 5,000 tokens of ordinary input

| | Opus 5.6 | Sonnet 5.6 |
| --- | --- | --- |
| Cost of one session | $1.77 | $0.89 |
| 40 sessions in a month | $70.80 | $35.40 |
| Session number that passes $20 | 12th | 23rd |
| Session number that passes $100 | 57th | 113th |

Without caching, the same Opus session would cost $11.12, about six times more. Keep that in mind when somebody compares API and subscription prices without mentioning the cache.

In this example, someone with fewer than 12 Opus sessions a month pays less on the API than on Pro. Above that, Pro wins as long as the work fits inside its limits. The table can't tell you whether 40 sessions fit, because the limits aren't published in tokens. Your own `/usage` screen can.

For comparison, Anthropic says that in company use Claude Code [averages about $13 per developer per active day](https://code.claude.com/docs/en/costs), and stays below $30 a day for 90% of users.

### Run the numbers yourself

Save this as `cost.mjs` and start it with `node cost.mjs`. Run on Node.js 24, December 2026, it prints the example costs above.

```js
// US dollars per million tokens. Check the prices before you use this.
const prices = {
  "Opus 5.6":   { input: 4, cacheWrite: 5,   cacheRead: 0.2, output: 20 },
  "Sonnet 5.6": { input: 2, cacheWrite: 2.5, cacheRead: 0.1, output: 10 },
};
const session = { input: 5000, cacheWrite: 150000, cacheRead: 2500000, output: 25000 };
const sessionsPerMonth = 40;

for (const [model, p] of Object.entries(prices)) {
  let cost = 0;
  for (const kind of Object.keys(session)) cost += (session[kind] * p[kind]) / 1e6;
  console.log(model, "session $" + cost.toFixed(2), "month $" + (cost * sessionsPerMonth).toFixed(2));
}
```

Your four token numbers are in Claude Code. Type `/usage` at the end of a normal session and read the lines under "Usage by model". Do this for five sessions and use the average.

## Which Claude plan should you choose for Claude Code?

Choose by how often you work, then let your usage correct you.

| You are | Start with | Why |
| --- | --- | --- |
| Curious, one small project | Pro, monthly | A fixed price while you learn |
| Coding a few evenings a month | API with a $5 to $20 credit | You pay nothing in quiet weeks |
| Coding most working days | Pro for two weeks, then decide | Many people buy Max before they know they need it |
| Stopped by the five-hour limit several times a week | Max | Five times the room in both windows |
| Running several sessions at once, all day | Ultra | No five-hour limit |
| Running Claude Code in scripts or CI | API | Billing per job, with a spending limit |
| A team | Team, with premium seats only for heavy users | Seats can be mixed |

I would not pay for a year on the first day. Prices, plan names and models in this field changed several times in 2026.

### Who should not pay for it?

If you only want help with a formula or a short script, normal chat in the free plan is enough. If you have never opened a project folder before, learn that first. And if your employer's code is involved, ask before you connect any AI tool to it.

## How do you see and cut your usage?

Type `/usage` inside Claude Code. API users see an estimated cost for the session. Subscribers see bars for their limits, plus a breakdown of what used them up. Press `d` or `w` to switch between the last day and the last week.

The habits that save the most are simple:

1. **Clear between tasks.** Run `/clear` before you start something unrelated. Old messages are sent again with every request.
2. **Match the model to the job.** Opus 5.6 is the default. Use `/model` to switch to Sonnet for small, well-described tasks, at half the token price.
3. **Switch at the start, not in the middle.** Each model has its own cache, so changing halfway makes Claude Code [read the whole conversation again](https://code.claude.com/docs/en/prompt-caching) at the higher price.
4. **Be specific.** "Add input validation to the login function in auth.ts" needs far less reading than "improve this codebase".
5. **Keep CLAUDE.md short.** This file loads in every session. Anthropic suggests staying under 200 lines.
6. **Lower the effort for easy work.** Thinking is billed as output. `/effort` reduces it.
7. **Watch parallel agents.** Every subagent sends its own requests, and they all count.

## Which billing mistakes cost people money?

**A forgotten API key.** If the variable `ANTHROPIC_API_KEY` is set on your computer, Claude Code can use it instead of your plan. You then pay API prices on top of the subscription. Type `/status` to see which account is active.

**Counting the included API credits.** Max comes with $100 and Ultra with $200 in monthly API credits, which sounds like a refund. They [don't cover Claude Code](https://platform.claude.com/docs/en/about-claude/api-credits-for-subscribers), and unused credit expires each month. They have real value only if you also build something on the API, such as [your own AI agent](/blog/learn/what-is-an-ai-agent).

**Trusting the cost line on a subscription.** On Pro, Max and Ultra, the estimated cost in `/usage` is not your bill. It shows what the same tokens would cost at API prices, which makes it a handy way to see whether your plan is good value.

## What should you do next?

Take Pro for one month, or put $5 on the API. Do five real tasks, write down the numbers from `/usage`, and run the script. If you are still choosing between assistants, start with [this comparison of ChatGPT, Claude, Gemini and Perplexity](/blog/tools/chatgpt-vs-claude-vs-gemini-vs-perplexity).

Want a project to practise on? Claude can also [edit short videos for you](/blog/build/edit-reels-with-claude), and the skills in [the AI engineer path](/blog/careers/how-to-become-an-ai-engineer) show where coding agents fit in a career.
