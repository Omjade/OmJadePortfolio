---
title: "CLAUDE.md file: what to put in it, with a real example"
seoTitle: "CLAUDE.md File: What to Put in It, with a Template"
description: "What a CLAUDE.md file is, where it goes, what to write and what to leave out, how it works with AGENTS.md and memory, plus a template and a real example."
category: build-in-public
hub: vibe-coding
primaryKeyword: claude md file
secondaryKeywords: [what is claude.md, claude.md example, claude.md template, claude.md best practices, claude code claude.md, where to put claude.md, how to create claude.md, claude init command, what to put in claude.md, claude.md vs agents.md, agents.md claude code, does claude code read agents.md, claude code memory, claude.md vs memory, claude.local.md, global claude.md, claude rules folder, claude.md import, claude.md too long, how long should claude.md be, claude ignoring claude.md, claude.md for nextjs, claude code project instructions]
geoKeywords: [CLAUDE.md file guide in English, Claude Code setup for developers in India, Claude Code setup for developers in the UK]
imageAlt: "A CLAUDE.md file open in an editor with two rules: run the tests and no dead links"
dek: "A CLAUDE.md file is a plain text file that gives Claude Code standing instructions for your project. Claude reads it at the start of every session. Put it in the main folder of the project, keep it under 200 lines, and write only what Claude can't work out from the code."
takeaways:
  - "A CLAUDE.md file holds commands, decisions and warnings that Claude can't find in the code."
  - "The usual place is the main folder of your project. Personal notes go in CLAUDE.local.md or in your home folder."
  - "Claude Code can now read AGENTS.md directly, but only when there is no CLAUDE.md on the project path."
  - "The file is guidance. A rule that must never be broken belongs in a hook or a permission rule."
goal: product
emailList: weekly
emailOffer: Get the free AI starter kit
emailOfferText: Six free courses, tools to try, prompts to copy and a plan for your first week.
faq:
  - q: "Is CLAUDE.md the same as a README?"
    a: "No. A README explains the project to people, often with background and pictures. CLAUDE.md is for the coding agent, so it holds short instructions such as the test command and the mistakes to avoid. If the README already says something useful, import it with @README.md instead of copying it."
  - q: "Should I commit CLAUDE.md to Git?"
    a: "Commit the project file, because everyone on the team should work with the same instructions. Keep CLAUDE.local.md out of Git by adding it to .gitignore. Never write passwords or keys in either file."
  - q: "Can I have more than one CLAUDE.md?"
    a: "Yes. Claude Code joins the files it finds in your working folder and the folders above it. A file in a subfolder loads later, when Claude opens or edits something in that subfolder. This suits a large project with separate parts."
  - q: "Does the name have to be in capital letters?"
    a: "Use the exact name CLAUDE.md, with capital letters and a lower-case md. That is how the documentation writes it, and some computers treat claude.md and CLAUDE.md as two different files."
  - q: "Does a CLAUDE.md file cost tokens?"
    a: "Yes. Its text is part of the context in every session, so each line takes a little space and attention even when it isn't relevant. Notes for people can go in HTML comments, which Claude Code removes before it loads the file."
  - q: "How do I update my CLAUDE.md?"
    a: "Edit it like any text file, or tell Claude to add this to CLAUDE.md. Read the change before you commit it. When a command or folder name changes, update the file in the same commit."
summary: "Start with your commands, one or two decisions and the mistakes you have already corrected twice. Check that the file loads, and remove a line for every line that stops being true."
sources:
  - title: "How Claude remembers your project (Claude Code Docs)"
    url: https://code.claude.com/docs/en/memory
  - title: "Best practices for Claude Code (Claude Code Docs)"
    url: https://code.claude.com/docs/en/best-practices
  - title: "AGENTS.md, the open format"
    url: https://agents.md
  - title: "AGENTS.md of omjade.com (GitHub)"
    url: https://github.com/Omjade/OmJadePortfolio/blob/main/AGENTS.md
published: 2026-12-25
status: published
---

Imagine a very good colleague who forgets everything each night. Every morning you explain the same three things: how to run the tests, which folder to leave alone, and why the prices are in dollars. A CLAUDE.md file is the note you leave on the desk.

The website you are reading was built with Claude Code, and its code is public. So this guide uses the site's own file as the example, including the lines I would cut today.

## What is a CLAUDE.md file?

A CLAUDE.md file is a Markdown file that gives Claude Code lasting instructions for a project. Markdown is plain text with simple marks for headings and lists. **Claude Code** is Anthropic's coding agent, a version of Claude that can read your files, change them and run commands.

Each session starts empty, without the last conversation. The [Claude Code documentation](https://code.claude.com/docs/en/memory) says Claude reads these files at the start of every session, so you don't have to repeat yourself.

One thing surprises people. The file is advice that Claude reads and normally follows. It is not a lock. Keep that in mind when we come to rules that can't have exceptions.

If agents are new to you, start with [what an AI agent is](/blog/learn/what-is-an-ai-agent). Claude Code is a good example of one.

## Where does the CLAUDE.md file go?

For most people the answer is the main folder of the project, next to files such as `package.json`. These are the four places Claude Code looks, as of December 2026:

| Place | Who it is for | Good for |
| --- | --- | --- |
| `CLAUDE.md` or `.claude/CLAUDE.md` in the project | Everyone on the project | Commands, decisions, warnings |
| `CLAUDE.local.md` in the project | Only you, only here | Your test account or local address |
| `~/.claude/CLAUDE.md` in your home folder | Only you, every project | How you like answers and commits |
| A system folder set by your company | Everyone in the company | Company rules |

The files add up. Claude Code puts them one after another and doesn't replace one with another. If two of them disagree, Claude may pick either, so it pays to keep them consistent.

### What if a rule matters in only one folder?

Put it in `.claude/rules/` as its own small file, with a `paths` line at the top. That rule loads only when Claude works with matching files:

```markdown
---
paths:
  - "src/api/**/*.ts"
---
- Check every request body before you use it.
- Return errors in the shape used by src/api/errors.ts.
```

## What should you put in a CLAUDE.md file?

Write down what Claude can't find by reading the code, or would have to search for again every time. Anthropic's [best practices page](https://code.claude.com/docs/en/best-practices) offers a test I like. Could Claude find this in the code, and would it actually go and look? If both answers are yes, leave the line out.

| Put it in | Leave it out |
| --- | --- |
| The exact commands to test, check and build | A list of every folder |
| Decisions made in a chat or a meeting | Things any good developer knows |
| Old code that new code must not copy | "Write clean code" |
| Words, prices or styles you always use | Long step-by-step procedures |
| A mistake you have corrected twice | Passwords, keys, private details |

### How do you write a line Claude can follow?

Make it something you could check with your own eyes. Compare these:

- Weak: "Test your changes."
- Better: "Run `npm test` before you say the work is done."
- Weak: "Keep the text friendly."
- Better: "Use 'you'. No emoji. Prices in US dollars."

A short reason helps too, because then Claude can judge cases the rule didn't mention. "Don't edit old migrations, because the live database has already run them" is better than the first half alone.

### How long should it be?

The documentation says to aim for under 200 lines per file. Longer files use more of the context and are followed less well. Splitting a long file into imports makes it tidier, but not lighter, since imported files load at the same time.

## A CLAUDE.md template to copy

Replace the parts in capital letters and delete every section you have nothing true to say about. An empty heading is just noise.

```markdown
# PROJECT NAME
WHAT IT IS AND WHO USES IT, IN ONE SENTENCE.

# Commands
- Start: npm run dev
- Check types and style: npm run typecheck && npm run lint
- Run one test file: npx vitest run PATH
- Done means: types, style and tests all pass

# Decisions you can't see in the code
- WE CHOSE X OVER Y BECAUSE Z.
- PRICES, DATES AND WORDS ARE WRITTEN LIKE THIS.

# Be careful
- FOLDER looks unused, but it is live.
- Never change FILE by hand. Run COMMAND instead.
- Ask before you add a package or change the database.

# Mistakes made before
- DATE: WHAT WENT WRONG, AND WHAT TO DO INSTEAD.
```

The last section grows with time, and it is the most useful one. When you catch yourself typing the same correction again, it goes there. Claude can also write a first version: type `/init` in a session, and it studies the project and drafts the file. Then your job is mostly deleting.

## What does a real CLAUDE.md file look like?

In the repo for this site, the whole CLAUDE.md is one line:

```text
@AGENTS.md
```

The `@` sign means "load this other file here". The instructions themselves live in [AGENTS.md](https://github.com/Omjade/OmJadePortfolio/blob/main/AGENTS.md), which had 71 lines and 15 numbered rules in December 2026. Here are three of the rules, exactly as written:

```text
1. The look comes from the designs. Port, don't reinvent. Fix phone and tablet layouts in `responsive.css`.
3. No dead links: link to a section only through `live` in `src/lib/sections.ts`.
5. Never invent numbers, clients or reviews. No emoji and no em or en dashes in site copy. Prices in USD.
```

None of these can be guessed from the code. The code can't tell you that inventing a client review is forbidden.

Now the honest part. If I run the "could Claude find this?" test over that file, not every line passes:

| In the file | Verdict | Why |
| --- | --- | --- |
| "Next 16 differs from older versions" and where its guides are | Keep | An AI model may have learned older versions |
| Rule 5, about invented numbers and dashes | Keep | A decision, not visible in the code |
| The check commands, with what each one covers | Keep | Claude needs them to test its own work |
| The table that explains each folder | Shorten | Claude can see the folders. Keep only the surprising ones |
| Rules that also have an automatic test | Shorten | The test catches the mistake, so a few words are enough |

Try the same thing with your file twice a year. Claude Code has a command for it as well: `/doctor prompt-audit` looks for old, broken or conflicting instructions and suggests edits. It needs version 2.1.283 or later.

## CLAUDE.md vs AGENTS.md: which one do you need?

[AGENTS.md](https://agents.md) is an open format for the same idea, read by many coding agents, including Codex, Cursor and GitHub Copilot's coding agent. If you use only Claude Code, a CLAUDE.md is enough. If you or your team use several tools, keep the instructions in AGENTS.md.

Many guides still say that Claude Code can't read AGENTS.md. That has changed. From version 2.1.277, Claude reads it by default in one case:

| Your project has | What Claude reads |
| --- | --- |
| Only AGENTS.md | AGENTS.md |
| Both files, with no import | Only CLAUDE.md |
| CLAUDE.md with the line `@AGENTS.md` | Both |

The middle row is the trap. Add a small CLAUDE.md, or even a private CLAUDE.local.md, and by default Claude stops reading AGENTS.md. The one-line import avoids this, and it also works in older versions. That is a good reason to leave it in place.

## CLAUDE.md vs memory: what's the difference?

You write CLAUDE.md. Claude writes its own **auto memory**, which is a folder of short notes on your computer about your preferences and corrections. Memory is on by default in local sessions, and it stays on that computer.

So "remember that I prefer short commits" goes to memory. A rule that a teammate also needs should go in the project file. Say "add this to CLAUDE.md" when that is what you want, because a plain "remember this" is saved to memory. Type `/memory` to see and edit both.

## How do you check that the file is loaded?

1. Save the file in the main folder of the project.
2. Start a new Claude Code session in that folder.
3. Type `/context all` and look for the file under **Memory files**.
4. Ask something only the file can answer, such as "Which command checks the types here?"

### Why does Claude ignore my CLAUDE.md?

Usually for one of four reasons. The file isn't loaded, the line is vague, two lines disagree, or the file has grown so long that the line gets lost. Go through them in that order.

Writing IMPORTANT in capitals is rarely the fix. If a line is clear and Claude still misses it now and then, you probably have a rule that needs enforcing. Secret files belong in a permission rule. A step that must always happen belongs in [a hook](/blog/build/claude-code-hooks), which is a small script that Claude Code runs by itself.

## Who can skip it?

You don't need this file for a quick script, a one-day experiment or a question about someone else's code. Claude reads the code well without help. Write the file when you come back to the project a second time and notice that you are repeating yourself.

The [Nextjs SEO guide](/blog/build/nextjs-seo) shows more of the code behind this site. A CLAUDE.md isn't only for programmers, either. If you [edit Reels with Claude](/blog/build/edit-reels-with-claude), the same file can hold your caption style and the rule that original clips are never changed. Comparing assistants first? Here is [how ChatGPT, Claude, Gemini and Perplexity differ](/blog/tools/chatgpt-vs-claude-vs-gemini-vs-perplexity).

To see how other people set up their projects, ask in the [Modern AI Society community](/community). The best lines in a CLAUDE.md often come from someone else's mistake.
