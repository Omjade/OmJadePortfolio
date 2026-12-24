---
title: "Claude Code best practices, in the order of a real job"
seoTitle: "Claude Code Best Practices, Step by Step (Real Repo)"
description: "Claude Code best practices in the order you need them: the brief, the plan, small steps, checks, review and commit, with true examples from this site's code."
category: build-in-public
hub: vibe-coding
primaryKeyword: claude code best practices
secondaryKeywords: [claude code tips, how to use claude code, claude code workflow, claude code for beginners, claude code prompts, claude code prompt example, claude code plan mode, claude code testing, claude code review, claude code auto mode, claude code permissions, claude code context window, claude code clear, claude code rewind, claude code commit, claude code cost, save tokens claude code, claude code mistakes, claude code large codebase, is claude code good for beginners, vibe coding best practices, claude code nextjs, claude code git workflow, claude code verify]
geoKeywords: [Claude Code best practices in English, Claude Code for developers in India, Claude Code for freelancers in the USA, Claude Code for small teams in the UK]
imageAlt: "Claude Code best practices as a checklist in order: plan, build, check and commit"
dek: "The most useful Claude Code best practices follow the order of the job. Write a brief with a clear finish line, agree on a plan for big changes, work in small steps, give Claude checks it can run itself, review the difference, then commit. Afterwards, turn every mistake into a rule or a test."
takeaways:
  - "Tell Claude what done looks like, and give it a command that proves it."
  - "Plan first when a change touches many files. Skip the plan when you can describe the change in one sentence."
  - "After two failed corrections, clear the conversation and write a better brief."
  - "When something breaks, add a test, so the same mistake can't come back quietly."
goal: product
emailList: weekly
emailOffer: Get the free AI starter kit
emailOfferText: Six free courses, tools to try, prompts to copy and a plan for your first week.
faq:
  - q: "Is Claude Code good for beginners?"
    a: "Yes, for small projects where a mistake is cheap. You still need to learn what Git is, how to read an error and how to open the page and test it. Without those three, you can't tell good work from work that only looks finished."
  - q: "Do I need special words like think harder?"
    a: "No. Anthropic says phrases like think step by step are ordinary text, and the effort level is the main control for how long Claude thinks. The one exception is ultrathink, which asks for deeper thinking on that one message. Facts about your project help more than magic words."
  - q: "How often should I clear the conversation?"
    a: "Clear it when you start a job that has nothing to do with the last one. The old messages are sent again with every request, so they cost tokens and distract. Stay in the same session while the work is connected."
  - q: "Should I let Claude Code run without asking me?"
    a: "For everyday work in a project under Git, auto mode is a sensible middle way, because a second model checks actions before they run. Keep firm limits for the things that worry you, such as deny rules for secret files. Leave the option that skips all checks for throwaway environments."
  - q: "What is the most common mistake with Claude Code?"
    a: "Accepting the sentence all tests pass without seeing the output. Ask for the command and its result, then open the page or run the program yourself. It takes a minute and finds the problems no test was written for."
  - q: "Can I use these practices with other coding agents?"
    a: "Most of them, yes. A clear brief, small steps, automatic checks and a human review work with any coding agent. The commands, such as /clear and /rewind, are the part that belongs to Claude Code."
summary: "Good results come from the work around the prompt: a clear finish line, a check Claude can run, and a person who reads the change. Pick your next small job and try the job card on it."
sources:
  - title: "Best practices for Claude Code (Claude Code Docs)"
    url: https://code.claude.com/docs/en/best-practices
  - title: "Choose a permission mode (Claude Code Docs)"
    url: https://code.claude.com/docs/en/permission-modes
  - title: "Vercel Cron Jobs usage and pricing"
    url: https://vercel.com/docs/cron-jobs/usage-and-pricing
  - title: "Commit 140ffb1 of omjade.com (GitHub)"
    url: https://github.com/Omjade/OmJadePortfolio/commit/140ffb1
  - title: "Manage costs effectively (Claude Code Docs)"
    url: https://code.claude.com/docs/en/costs
published: 2026-12-25
status: published
---

Most lists of tips give you thirty ideas in no order. A real job has an order. You explain it, plan it, build it, check it, read it and save it. Each part can go wrong in its own way.

This site was built with Claude Code, and its [code is public](https://github.com/Omjade/OmJadePortfolio). So the examples below are things you can open and read, not stories.

## What are the Claude Code best practices that matter most?

Three habits do most of the work. Say what "done" means, give Claude a check it can run, and read the change before you keep it. The rest of this guide shows where each habit fits.

| Step | Your job | What goes wrong without it |
| --- | --- | --- |
| 1. Brief | Say what done looks like | Claude builds the wrong thing well |
| 2. Plan | Agree on the approach | You find out after twenty files |
| 3. Build | Keep steps small | One bug hides inside a big change |
| 4. Check | Give a pass or fail command | "Done" means "looks done" |
| 5. Review | Read the difference | Strange extras slip in |
| 6. Save | Commit, then add the lesson | The same mistake returns |

## Step 1: how do you write a good brief?

Give Claude the facts it can't see: the goal, where to look, what to leave alone and how you will judge the result. Claude Code reads your files by itself, so you don't have to explain the code.

Here is a job card you can copy. Fill it in like a note to a colleague:

```text
Goal: what should be different for the user, in one sentence.
Where: the page, file or feature. Paste the error or a screenshot.
Copy the style of: an existing part that is done well.
Leave alone: what must not change.
Done when: the commands that must pass, and what I will look at myself.
If unsure: ask me before you guess.
```

And here is a filled-in example for a contact form:

```text
Goal: people who leave the email field empty see a friendly message.
Where: src/components/forms, the contact form only.
Copy the style of: the signup form, which already does this.
Leave alone: the wording of the success message.
Done when: npm run typecheck and npm test pass, and the message shows at 390 pixels wide.
If unsure: ask me before you guess.
```

It takes two minutes. "Fix the contact form" takes five seconds, and then half an hour of corrections.

### What if you don't know what you want yet?

Let Claude interview you. Ask it to keep asking questions until it could write the plan, and then to save the answers in a file. Start a new session with that file. The new session gets clean instructions without your hesitation in it.

### What belongs in a file instead of the brief?

Anything you would write in every brief. That goes in [CLAUDE.md](/blog/build/claude-md-file), or in AGENTS.md if you use several coding tools. In the repo for this site, one of those lasting rules is "new blog posts and stories stay `draft` until Om approves them". Nobody has to remember to say it.

## Step 2: when should you ask for a plan?

Ask for a plan when the change touches several files, when there is more than one good way to do it, or when it would be painful to undo. If you can describe the whole change in one sentence, skip the plan.

**Plan mode** makes Claude study the code and propose changes before it edits. Put `/plan` in front of a prompt, or press `Shift+Tab` until the status bar shows plan mode.

Read the plan for three things. Which files will change? What is missing? What is there that you didn't ask for? A sentence about an extra package or a "small clean-up" is much easier to remove now than later.

## Step 3: how do you keep the work on track?

Watch the first minute. If Claude heads the wrong way, press `Esc`. The work so far is kept, and you can correct the direction in one sentence.

- **One job at a time.** "Add the form" and "change the colours" are two jobs, and two commits.
- **Two corrections, then stop.** If the same thing is wrong for the second time, type `/clear` and write a new brief with what you learned. The failed attempts are no longer in the way.
- **Go back when needed.** `/rewind` returns the code, the conversation or both to an earlier message. It covers files Claude changed with its editing tools, but not files changed by a command. Git is still your real safety net.

### Which permission mode is right?

As of December 2026, new terminal and VS Code sessions [start in auto mode](https://code.claude.com/docs/en/permission-modes). Claude works without asking about each routine step, while a second model checks actions before they run.

That is comfortable, but the second model can also be wrong. If something must never happen, such as reading your `.env` file, set a deny rule in the settings. A sentence in the chat isn't enough.

## Step 4: how does Claude check its own work?

Give it commands that answer pass or fail. Then Claude can run them, read the error, fix the cause and run them again without you. [Anthropic's own guide](https://code.claude.com/docs/en/best-practices) says that if a repo already has such a check, the command that runs it is the most useful line in your CLAUDE.md.

This is what that looks like in the repo for this site:

| Command | What it catches |
| --- | --- |
| `npm run typecheck` | Code that doesn't fit together |
| `npm run lint` | Risky or untidy code |
| `npm test` | Broken rules, such as a form that points to a missing address |
| `npm run check:site` | Dead links, double titles, missing descriptions, more than one main heading |
| `npm run check:e2e` | Signup, contact form and phone menu in a real browser |
| `node scripts/shot.mjs` | Layout, with screenshots at 390, 820 and 1440 pixels |

You don't need all six. On a new project I would start with the type check and one test for the thing that would hurt most if it broke.

Look at the fourth row again. The site crawler opens every page it can reach from the homepage and prints a list of problems. No AI is involved. It is a normal script of about 80 lines, and Claude is good at writing scripts like that. Ask for one that fits your project.

### What can't a check tell you?

A check can't tell you that a sentence is boring, a button is in a silly place or a feature isn't needed. Open the page on your phone. Click the thing. Ask Claude for proof as well: the command it ran and the output, or a screenshot.

## Step 5: how do you review code you didn't write?

Read the difference, not the whole project. Type `git diff` or open the change view in your editor, and ask four questions:

1. Did anything change that I didn't ask for?
2. Is there a new package, setting or file, and do I know why?
3. Did a test get weaker or disappear?
4. Is there a key, a password or a private address in it?

If you don't understand a part, ask Claude to explain it as if you had to fix it at midnight. If the explanation doesn't make sense, the code may not either.

For bigger changes, get a second opinion. `/code-review` starts a fresh reviewer that hasn't seen your conversation. Ask it for problems that affect the result and tell it to skip matters of taste. Otherwise you get a long list and end up polishing things nobody will notice.

## Step 6: what should you do after the commit?

Commit each finished job on its own, with a message that says what changed for the user. One from this repo reads "Browser journeys wait for the test database before timing forms". You can guess what it fixed without opening it.

Then spend two minutes on the lesson. This is the habit most guides leave out, and there is a true example in the history of this site.

### A real example: one wrong schedule, one new test

Early on, a background job was set to run every five minutes:

```text
{ "path": "/api/jobs/outbox", "schedule": "*/5 * * * *" }
```

That is a normal schedule. But the free plan at Vercel, the company that hosts the site, [allows each job to run only once a day](https://vercel.com/docs/cron-jobs/usage-and-pricing), and a deployment with a faster schedule fails. The type check, the linter and the tests can all be green, because nothing is wrong with the code.

The [commit of 22 December 2026](https://github.com/Omjade/OmJadePortfolio/commit/140ffb1) changes the schedule to once a day. It also adds this test:

```text
it("runs scheduled jobs at most once a day, or Vercel's free plan refuses the deployment", () => {
  for (const c of JSON.parse(read("vercel.json")).crons) expect(c.schedule, c.path).toMatch(/^\d+ \d+ /);
});
```

It is three lines long, and the name explains the reason. If Claude, or a person, ever sets a faster schedule again, the test fails in seconds and says why.

### Rule, test or hook: where does the lesson go?

| The mistake was about | Put the lesson in | Why |
| --- | --- | --- |
| A preference or a style | CLAUDE.md | Claude can weigh it case by case |
| Something a script can measure | A test | It fails for everybody, not only for Claude |
| Something that must never happen, even once | A hook or a deny rule | Claude Code applies it every time |

Don't turn everything into [a hook](/blog/build/claude-code-hooks). Each one needs care, and most lessons are preferences.

## How do you keep the cost down?

Each request sends the conversation again, so long sessions with mixed jobs cost the most. Four habits help:

- Type `/clear` between jobs that have nothing in common.
- Type `/usage` to see where your usage went before you change anything.
- Use lower effort for quick, simple back and forth, and higher effort for a bug you can't explain.
- Point Claude to the right file, so it doesn't have to search the whole project.

For teams, Anthropic's [cost page](https://code.claude.com/docs/en/costs) says the average across companies is around $13 per developer per active day, as of December 2026. Your number depends on [your plan](/blog/tools/claude-code-pricing), the model and the size of your jobs, so check your own usage after a week.

## Which old advice can you stop following?

Several popular tips are out of date. Anthropic keeps a list, and these three surprise people most:

- **Capital letters and IMPORTANT.** Current models follow a plain sentence. Shouting mostly makes them overdo that one rule.
- **A full description of your folders.** Claude reads the project itself. Write only what isn't in there.
- **Helpers for better answers.** Giving the same job to [a subagent](/blog/build/claude-code-subagents) doesn't make the answer smarter. It helps for parallel work or a fresh review.

## Who is this too much for?

If you are trying an idea on a Saturday, skip most of this. Write one clear sentence, look at the result and throw it away if you don't like it. These steps earn their time when other people will use the result, or when you will have to change it next month.

If you want to learn the thinking behind it, read [what an AI agent is](/blog/learn/what-is-an-ai-agent) and then [how to become an AI engineer](/blog/careers/how-to-become-an-ai-engineer). For the same habits in a job without code, see how to [edit Reels with Claude](/blog/build/edit-reels-with-claude).

A company that wants this set up for a team can talk to Jade AI Labs about [AI development](/labs/ai-development). For your own project, copy the job card and use it on the next small thing you fix.
