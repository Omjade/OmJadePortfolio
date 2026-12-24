---
title: "What is vibe coding? A beginner's guide with safety checks"
seoTitle: "What Is Vibe Coding? A Beginner's Guide"
description: "What is vibe coding? Where the term came from, which projects it suits, how to start with a prompt you can copy, and ten checks before your app goes online."
category: learn-ai
hub: vibe-coding
primaryKeyword: what is vibe coding
secondaryKeywords: [vibe coding meaning, vibe coding definition, vibe coding explained, vibe coding for beginners, who invented vibe coding, andrej karpathy vibe coding, how to start vibe coding, vibe coding tools, best vibe coding tools, vibe coding with claude code, lovable vibe coding, replit vibe coding, vibe coding examples, vibe coding projects, vibe coding prompt, vibe coding vs coding, vibe coding vs ai assisted coding, vibe coding vs no code, is vibe coding safe, vibe coding security, vibe coding risks, is vibe coding free, can i vibe code an app, vibe coding without coding experience, row level security, what is agentic coding]
geoKeywords: [what is vibe coding in simple English, vibe coding for beginners in India, vibe coding course online in the UK]
imageAlt: "What is vibe coding: a chat that asks for a booking page and gets a finished one to try"
dek: "Vibe coding means building software by telling an AI what you want in plain words, running what it makes and asking for changes, without really reading the code. Andrej Karpathy named it in February 2025. It is great for prototypes and personal tools, and risky for apps that hold other people's data."
takeaways:
  - You describe, the AI writes the code, you test the result and describe the next change.
  - "Andrej Karpathy coined the term on February 2, 2025, and said it was fine for throwaway weekend projects."
  - The best first projects are small tools for yourself, with no logins, payments or private data.
  - Code that works can still be unsafe. In Veracode's 2026 tests, about 44% of AI coding tasks introduced a risky flaw.
  - Before you go online, check who can read the data, where your secret keys are and what happens when someone misuses it.
goal: community
emailList: weekly
emailOffer: Get the free AI starter kit
emailOfferText: Six free courses, tools to try, prompts to copy and a plan for your first week.
faq:
  - q: Do I need to know how to code to start vibe coding?
    a: No. You can build a small working tool by describing it. Some basics soon help, such as what a database is, what an API key does and how to read an error message, because those are the places where beginners get stuck.
  - q: Is vibe coding free?
    a: You can start for free. Lovable's free plan, for example, gives daily credits, and the Claude app has a free version. Larger projects need a paid plan, and you may also pay for hosting, a domain and any AI your app uses.
  - q: Is vibe coding the same as no-code?
    a: No. No-code tools give you ready-made blocks inside their own system. Vibe coding produces real code, which you can usually take with you and change. The freedom is greater, and so is the chance of a hidden mistake.
  - q: Can I sell an app I made with vibe coding?
    a: Yes, people do. Have someone who can read code check the login, the data access and the payments before you take money. Read the terms of your tool too, so you know who owns the code and what you may do with it.
  - q: Is vibe coding bad for learning to program?
    a: It depends on how you use it. If you accept everything, you learn little about code. If you ask the AI to explain each change and then predict what will happen, it can be a patient teacher.
  - q: Will vibe coding replace developers?
    a: It lets many more people make small software. Someone must still design larger systems, keep them secure and fix them when they break. Those skills become more useful as more code gets written.
  - q: What is the difference between vibe coding and agentic coding?
    a: Agentic coding means an AI tool plans, edits files, runs commands and tests by itself. Vibe coding describes your attitude, which is accepting the result without reading it. You can use an agentic tool and still review every change.
summary: "Vibe coding is the quickest way to turn an idea into something you can click. Begin with a small tool for yourself, save a version after each good step, and run the ten checks before anyone else's data goes near it."
sources:
  - title: "The original vibe coding post (Andrej Karpathy on X)"
    url: https://x.com/karpathy/status/1886192184808149383
    date: "2 Feb 2025"
  - title: "Not all AI-assisted programming is vibe coding (Simon Willison)"
    url: https://simonwillison.net/2025/Mar/19/vibe-coding/
    date: "19 Mar 2025"
  - title: "Vibe coding MenuGen (Andrej Karpathy)"
    url: https://karpathy.bearblog.dev/vibe-coding-menugen/
    date: "27 Apr 2025"
  - title: "2026 GenAI Code Security Report (Veracode)"
    url: https://www.veracode.com/blog/2026-genai-code-security-report-ai-risk
    date: "28 Jul 2026"
  - title: "CVE-2025-48757 (US National Vulnerability Database)"
    url: https://nvd.nist.gov/vuln/detail/CVE-2025-48757
  - title: "Row Level Security (Supabase Docs)"
    url: https://supabase.com/docs/guides/database/postgres/row-level-security
  - title: "Security (Lovable Docs)"
    url: https://docs.lovable.dev/features/security
  - title: "OWASP Top 10:2025"
    url: https://top10.owasp.org/2025
published: 2026-12-25
status: published
---

Say you want a page that splits a restaurant bill between friends. You type that sentence into an AI tool, and a minute later there is a working page. You say "add a tip option", and the option appears. You never look at the code.

That is vibe coding. The rest of this guide covers where the name came from, what it is good for, how to start and what to check before you share what you made.

## What is vibe coding, exactly?

Vibe coding is making software by describing what you want to an AI, running the result and asking for changes, without reading or fully understanding the code. You judge it by whether it works when you use it.

Compare it with asking a builder for a shelf. You say where it goes, you look at it, and you ask for it to be lower. You don't inspect the screws. That is fine for a shelf that holds books, and a worry for one above a child's bed.

People now use the term loosely for any coding with AI. Collins Dictionary, which made it [Word of the Year for 2025](https://www.euronews.com/culture/2025/11/06/vibe-coding-named-word-of-the-year-by-collins-dictionary), defines it as using AI "prompted by a natural language to assist with the writing of computer code". The original meaning was narrower, and the difference matters.

### Where did the term come from?

Andrej Karpathy, a founding engineer at OpenAI and former AI director at Tesla, [posted it on X on February 2, 2025](https://x.com/karpathy/status/1886192184808149383). He described a new kind of coding "where you fully give in to the vibes, embrace exponentials, and forget that the code even exists."

The rest of the post matters too. He called it "not too bad for throwaway weekend projects". He is a very experienced programmer, and he was describing something he did for fun.

### Vibe coding vs AI-assisted coding: what's the difference?

The difference is whether somebody reads the code. Developer Simon Willison drew this line early: vibe coding is building with a language model [without reviewing the code it writes](https://simonwillison.net/2025/Mar/19/vibe-coding/). If you review it, test it and can explain it, he calls that software development with a good assistant.

| | Vibe coding | AI-assisted coding | No-code |
| --- | --- | --- | --- |
| You work with | Plain words | Plain words and code | Ready-made blocks |
| Who reads the code | Nobody | You or your team | There is little to read |
| Good for | Prototypes, personal tools | Products people rely on | Forms, sites, simple apps |
| When it breaks | You ask the AI again | You find the cause | You ask the tool's support |
| Skill needed | Clear descriptions | Programming | Learning the tool |

## Which projects suit vibe coding?

Choose by the harm a mistake could cause. A broken bill splitter makes someone laugh. A broken clinic app can leak a patient's history.

| Project | Vibe code it? | Why |
| --- | --- | --- |
| Calculator, timer, quiz, habit tracker for yourself | Yes | Easy to check, nothing private |
| Landing page or event page | Yes | You can see whether it is right |
| Prototype to show an idea | Yes | It is meant to be thrown away |
| Tool that cleans your own spreadsheets | Yes, on a copy | Compare the result with the original |
| Internal tool for a small team | With a review | Other people will trust its numbers |
| App with logins and customer data | Only with an expert check | A leak harms other people |
| Payments, health, legal or children's data | No | The harm is too great to guess |

You should also skip it for anything you can't test yourself. If you wouldn't notice a wrong tax result, you can't vibe code a tax tool.

## How do you start vibe coding?

Pick one tiny project, describe it fully before the AI writes anything, and then change one thing at a time. An evening is enough for the first version.

### Which tool should a beginner use?

There are two main types. **App builders** run in the browser and take care of hosting. **Coding agents** work on files on your computer and give you more control.

| Tool | Type | Cost to start, as of December 2026 |
| --- | --- | --- |
| [Lovable](https://docs.lovable.dev/introduction/plans-and-credits) | App builder | Free plan with 5 build credits a day, up to 30 a month |
| [Replit](https://replit.com/pricing) | App builder and online editor | Core plan, $20 a month |
| [Claude Code](https://claude.com/pricing) | Coding agent | In Claude Pro, $20 a month |

If you have never seen code, begin with an app builder. If you are happy with folders and a terminal, a coding agent will take you further, and this guide shows [how to use Claude Code](/blog/tutorials/how-to-use-claude-code). You can also ask a normal chat app for "one HTML file" and open it in your browser, which costs nothing and teaches you a lot.

### What should your first prompt say?

Write a short plan, so the AI has less to guess. Copy this and replace the brackets:

> Build a small web app: [bill splitter].
>
> Who uses it: [me and my friends, on a phone].
>
> It must: [1. take a total, 2. take the number of people, 3. add a tip, 4. show the amount each person pays].
>
> It must not: ask for a login, store personal data or use paid services.
>
> Look: [plain, large numbers, works on a small screen].
>
> Before you write code, list your plan and ask me up to three questions. Build the simplest version first. After each change, tell me what you changed and how I can test it.

The "must not" line saves the most trouble. Without it, tools like to add accounts and databases that you then have to protect.

### How do you work after the first version?

1. **Test like a stranger.** Enter zero, a negative number, an emoji and a very long name.
2. **Ask for one change per message.** If something breaks, you know which change did it.
3. **Save each good version.** Use the tool's history or checkpoints, or Git if you know it.
4. **Paste the full error.** Add what you clicked and what you expected.
5. **Go back instead of digging deeper.** After three failed fixes, return to the last good version and describe the change in another way.

My rule for step 5 is strict, because each failed fix leaves some code behind and the next fix has to work around it.

## Why does the last part take so long?

The first version is quick. The parts around it, such as accounts, payments, keys and hosting, are slow. Even Karpathy found this.

In April 2025 he vibe coded MenuGen, an app that makes pictures of the dishes on a menu. [He wrote](https://karpathy.bearblog.dev/vibe-coding-menugen/) that the first prototype on his own computer "took very little time". Then came outdated instructions from the AI, a failed deployment, a login service that needed a custom domain, and a payment bug. The AI first matched payments to people by email address, which he caught and had changed.

That last detail deserves attention. The app looked finished, and the mistake was only visible to someone who knew what to look for.

## Is vibe coding safe?

It is safe for a private tool that holds nothing sensitive. It isn't safe by default for a public app, because the AI aims for code that works, and unsafe code often works perfectly.

Two pieces of evidence:

- **Testing.** Security company Veracode reported in July 2026 that [about 44% of AI coding tasks](https://www.veracode.com/blog/2026-genai-code-security-report-ai-risk) in its tests introduced a risky vulnerability. The average pass rate had moved only from 55% to 56% since its first report. Veracode sells security tools, so keep that in mind.
- **A real case.** A flaw recorded as [CVE-2025-48757](https://nvd.nist.gov/vuln/detail/CVE-2025-48757) let strangers read or change database tables in some sites made with Lovable, up to April 2025. Lovable disputes the record and says each customer is responsible for protecting their app's data.

Both sides of that dispute lead to the same advice. The tools have since added checks, and Lovable's own documentation still says, "[You are still responsible for your app's security](https://docs.lovable.dev/features/security)."

### What was the actual mistake?

In many of these apps, the browser talks straight to the database. A public key in the page is normal in that design. What protects the data is a set of rules in the database called **row level security (RLS)**, which decides which rows each person may see.

If the rules are missing, anyone can ask for everything. Supabase, a database used by many app builders, tells you to [enable RLS on every table in an exposed schema](https://supabase.com/docs/guides/database/postgres/row-level-security), meaning every table that can be reached from outside.

## What should you check before putting the app online?

Go through these ten checks. If you can't answer one, don't publish yet. Several match the first items on the [OWASP Top 10](https://top10.owasp.org/2025), the standard list of web app risks, where broken access control is number one.

1. **Two-account test.** Make users A and B. Log in as B and try to open A's page by copying the address. You should be refused.
2. **Logged-out test.** Open every private page in a private browser window.
3. **Database rules.** Confirm that every table has access rules, and read them in plain words.
4. **Secret keys.** Search the project for words like "key", "secret" and "password". Secrets belong in the host's settings, never in the page or in a public repository.
5. **Input.** Type code such as `<b>hello</b>` into each text box. It should appear as plain text, not bold.
6. **Spending limits.** Set a monthly cap on every paid service the app calls.
7. **Payments.** Use a known payment provider's own checkout page, and test a failed payment and a refund.
8. **Backups.** Know how to restore yesterday's data, and try it once.
9. **Less data.** Delete every field you don't need. Data you never collect can't leak.
10. **A second pair of eyes.** Run the tool's security scan, then ask a developer to look at login, data access and payments.

This prompt helps with checks 3 and 4. Use it in a new chat, so the AI isn't defending its own work:

> Review this app as a security tester. List every place where a user could see or change another user's data, every secret in the code, and every table without access rules. For each one, name the file, explain the risk in one sentence and tell me how to test it by hand. Don't change any code yet.

An AI review can miss things too, which is why the two-account test comes first. If your app stores data about people in the EU, the UK or another place with privacy law, you also have legal duties, whoever or whatever wrote the code.

## Where can you go from here?

Once your first tool works, ask the AI to explain one file to you each day. You will soon recognise the parts of an app, and your prompts will improve because you can name what you want.

Vibe coding also works for creative jobs. In [editing Reels with Claude](/blog/build/edit-reels-with-claude), the same describe, run and adjust routine is used to edit video. If you would rather connect apps than build one, try the [n8n tutorial](/blog/tutorials/n8n-ai-email-assistant).

And if you find that you enjoy reading the code, that is a good sign. The [AI engineer roadmap](/blog/careers/how-to-become-an-ai-engineer) shows what to learn next, and the [Modern AI Society](/community) is a friendly place to show your first build. For an app that customers will depend on, talk to a developer, or see how [custom AI development](/labs/ai-development) works.
