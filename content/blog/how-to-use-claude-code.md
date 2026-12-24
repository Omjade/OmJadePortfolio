---
title: "How to use Claude Code: from install to your first project"
seoTitle: "How to Use Claude Code: A Beginner's First Project"
description: "How to use Claude Code as a beginner: install it, choose a permission mode, plan and build a small first project, undo mistakes and copy good first prompts."
category: tutorials
hub: vibe-coding
primaryKeyword: how to use claude code
secondaryKeywords: [claude code tutorial, claude code for beginners, what is claude code, how to install claude code, install claude code windows, install claude code mac, claude code desktop app, claude code vs code, claude code without terminal, claude code permission modes, claude code auto mode, claude code plan mode, how to use plan mode in claude code, claude code undo changes, claude code rewind, claude code commands, claude code shortcuts, claude code first project, claude code prompts, claude code examples, claude md file, claude code git, claude code not recognized, claude code command not found, is claude code free, can beginners use claude code]
geoKeywords: [how to use Claude Code in India, Claude Code tutorial in the UK, Claude Code supported countries]
imageAlt: "How to use Claude Code: a terminal opens a project, starts Claude and asks for a plan first"
dek: "To use Claude Code, install it, open an empty project folder and type claude. Describe one small thing to build, ask for a plan first, read the plan and approve it. Check the result yourself, and use /rewind if you want to undo the edits. You need a paid Claude plan or a Console account."
takeaways:
  - "Claude Code works on files in a folder. It can read, write and run commands there."
  - "New terminal sessions now start in auto mode, so switch to manual mode while you learn."
  - "Plan mode makes Claude propose the work before it edits your files."
  - "/rewind undoes Claude's own edits, but not everything a command did. Git is the real safety net."
  - "The best first prompt names the result, the limits and a test with the right answer."
goal: community
emailList: weekly
emailOffer: Get the free AI starter kit
emailOfferText: Six free courses, tools to try, prompts to copy and a plan for your first week.
faq:
  - q: "Can a complete beginner use Claude Code?"
    a: "Yes, for small personal projects you can check by using them. You don't have to write code, but you do have to say clearly what you want and test the result. Learn a little about files, folders and Git along the way."
  - q: "Is Claude Code free?"
    a: "It isn't part of the free Claude plan. Anthropic's quick start asks for a Pro, Max, Ultra, Team or Enterprise subscription, or a Console account with prepaid credits. Large companies can also connect through a cloud provider."
  - q: "Do I need VS Code to use Claude Code?"
    a: "No. It runs in a plain terminal, in the Claude desktop app and on the web. There are also add-ons for VS Code and JetBrains editors if you already use one."
  - q: "What is the difference between Claude and Claude Code?"
    a: "Claude in the chat app mostly answers you, and you copy the result. Claude Code works inside a project folder: it opens files, edits them and runs commands. Use the chat for questions and Claude Code for work on real files."
  - q: "Can Claude Code delete my files?"
    a: "It can run commands, so treat that as possible. Start in a new folder with nothing valuable in it, use manual mode and read each command before you approve it. Keep a backup or a Git commit of anything you care about."
  - q: "How do I stop Claude Code in the middle of a task?"
    a: "Press Esc. It stops the current turn and keeps the work so far, so you can give a new direction. If you have corrected the same thing twice, type /clear and start again with a better prompt."
summary: "Make an empty folder, start in plan mode and build the bill splitter with the prompt above. Check the two test numbers, undo one change on purpose with /rewind, and save the result with Git. Then choose your own small idea."
sources:
  - title: "Quickstart (Claude Code Docs)"
    url: https://code.claude.com/docs/en/quickstart
  - title: "Choose a permission mode (Claude Code Docs)"
    url: https://code.claude.com/docs/en/permission-modes
  - title: "Checkpointing (Claude Code Docs)"
    url: https://code.claude.com/docs/en/checkpointing
  - title: "Get started with the desktop app (Claude Code Docs)"
    url: https://code.claude.com/docs/en/desktop-quickstart
  - title: "Best practices for Claude Code (Claude Code Docs)"
    url: https://code.claude.com/docs/en/best-practices
  - title: "Troubleshoot installation and login (Claude Code Docs)"
    url: https://code.claude.com/docs/en/troubleshoot-install
  - title: "Terminal guide for new users (Claude Code Docs)"
    url: https://code.claude.com/docs/en/terminal-guide
published: 2026-12-25
status: published
---

The hard part of Claude Code isn't the typing. It is knowing what to ask for, what to approve and how to go back when something goes wrong.

This guide shows how to use Claude Code from the first install to one finished small project: a page that splits a restaurant bill. The steps follow Anthropic's documentation as of December 2026. The session itself was not run for this post, so your screen and Claude's wording may differ a little.

## What is Claude Code?

Claude Code is Anthropic's coding assistant that works directly on the files in a folder. You describe a result in plain words, much like [vibe coding](/blog/learn/what-is-vibe-coding), but you stay in control of each change. It reads the files, writes or changes them, and runs commands to check its work.

Picture a builder in your house instead of one on the phone. The one on the phone can give good advice. The one in your house can fix the shelf, and can also drill into the wrong wall. That is why this guide spends time on permissions and undoing.

It suits small websites, tools for yourself, scripts that clean up files, and changes to projects you already have. Don't begin with your company's live system.

## How do you install Claude Code?

You can use the desktop app, which needs no terminal, or install it in the terminal with one command. Either way you need a paid Claude plan or a Console account. See [Anthropic's price page](https://claude.com/pricing) for current prices, or my guide to [Claude Code pricing](/blog/tools/claude-code-pricing).

### Option A: the desktop app

1. Download the Claude app from the [desktop guide](https://code.claude.com/docs/en/desktop-quickstart) and sign in.
2. Open the **Code** tab in the sidebar.
3. Under the prompt box, choose **Local** and then **Open folder**.

### Option B: the terminal

A terminal is a window where you type commands. On Windows, open the Start menu and search for "PowerShell". On a Mac, press Cmd and Space, then type "Terminal". Paste the line for your system and press Enter.

```bash
# Mac or Linux
curl -fsSL https://claude.ai/install.sh | bash
```

```powershell
# Windows PowerShell
irm https://claude.ai/install.ps1 | iex
```

The installer shows no progress while it downloads, so leave the window open. When it's done, open a **new** window and type `claude --version`.

**You should see** a version number followed by `(Claude Code)`.

On Windows, Anthropic also recommends [Git for Windows](https://git-scm.com/downloads/win). You will want Git later in this guide anyway.

## How do you start your first session safely?

Start in a new, empty folder and switch to manual mode. Claude Code works where you open it, so never start it in your whole Documents folder.

```bash
mkdir bill-splitter
cd bill-splitter
claude
```

The first time, your browser opens so you can sign in. **You should see** a prompt with the version, the model and the folder name above it. Check that the folder is the right one.

### Which permission mode should you choose?

Choose **manual** for your first few sessions. A permission mode decides what Claude may do without asking you.

Many tutorials say that Claude Code asks before every change. That is no longer how it starts. [Since version 2.1.283](https://code.claude.com/docs/en/permission-modes), terminal and VS Code sessions begin in **auto** mode, where a second model checks actions in the background.

| Mode | What it does without asking | Use it when |
| --- | --- | --- |
| **Manual** | Reads files in your folder | You are learning, or the files matter |
| **Accept edits** | Also edits files and does simple file jobs | You trust the plan and will check the result |
| **Plan** | Reads and explores, then proposes | The task has more than one step |
| **Auto** | Everything, with background safety checks | Long tasks, once you know the tool |

Press **Shift+Tab** to change the mode, and look for `manual mode on` at the bottom. To begin a session that way, type `claude --permission-mode manual`.

There is also a mode that skips the checks. Anthropic says it is only for isolated containers and virtual machines. Leave it alone.

## How do you build a first project with Claude Code?

You ask for a plan, approve it, check the result with numbers you know, and then ask for one change at a time. The bill splitter is a good first project because it is one file, and you can check the maths on paper.

### Step 1: ask for a plan

Close the session with `/exit` and start one in plan mode:

```bash
claude --permission-mode plan
```

Paste this prompt:

```
Build a bill splitter as one file, index.html. No libraries and
no internet connection needed.

Inputs: bill amount, tip in percent, number of people.
Show: tip amount, total, and amount per person, with 2 decimals.

Rules:
- It must be easy to use on a phone.
- If people is 0 or empty, show a short message, not an error.

Check your work with these cases:
- Bill 80, tip 15, people 4: tip 12.00, total 92.00, each 23.00
- Bill 50, tip 0, people 3: tip 0.00, total 50.00, each 16.67

Ask me if anything is unclear before you plan.
```

**You should see** questions or a written plan, and no new file yet.

### Step 2: read the plan like a buyer

Look for three things: the number of files, anything you didn't ask for, and how it will check the two cases. If something is off, choose **No, keep planning** and say what to change. When it looks right, choose **Yes, manually approve edits**.

Plan mode has one limit. Claude's file edits usually wait for your approval, but the documentation notes that a command it runs while planning can still change files. An empty folder keeps that risk small.

### Step 3: approve the change

Claude now asks before it creates `index.html`. Read what it shows you. You don't need to understand each line, but the file name and folder should match the plan.

If it wants to run a command you don't know, ask "What does this command do, and what can it change?" before you say yes.

### Step 4: test it yourself

Open `index.html` in your browser and type in both cases. Then try to break it: 0 people, letters in the bill box, a very large number.

Notice the second case. Three people paying 16.67 each is 50.01, one cent too much. Is that fine for you, or should one person pay less? This is the kind of decision the AI can't make for you.

### Step 5: ask for one change

Describe what you see, what you want and what must stay the same:

```
With 50 split by 3, the shares add up to 50.01. Make one person
pay the difference and show it, for example "2 people pay 16.67,
1 person pays 16.66". Keep everything else the same. Then run
through both earlier cases again and show me the numbers.
```

Asking for the numbers matters. "It works" tells you little, and a result you can compare tells you a lot.

## How do you undo changes in Claude Code?

Type `/rewind`, or press Esc twice when the prompt box is empty. You get a list of your earlier prompts, and you choose how far to go back.

- **Restore code and conversation** takes both back to that point.
- **Restore code** undoes the file changes and keeps the chat.
- **Restore conversation** keeps the files and rewinds the chat.

Try it once on purpose, while nothing is at stake. Ask for a bright pink background, then undo it.

[Rewinding has gaps](https://code.claude.com/docs/en/checkpointing). It covers edits Claude made with its own editing tools. A file that was changed or deleted only by a command isn't restored. Anthropic says plainly that it doesn't replace version control.

So save good states with **Git**, a tool that keeps the history of a folder. If Git is installed, you can ask in plain words:

```
Set up Git in this folder and commit the working version with a
clear message.
```

Do this each time something works. A commit is like a saved point in a game: you can come back to it days later.

## What are good first prompts for Claude Code?

A good prompt names the result, the limits and how to check it. These cover the first week. Change the words in brackets.

| Situation | Prompt |
| --- | --- |
| A folder you don't know | "Explain what this project does and where it starts. Don't change anything." |
| A bug | "When I [do this], I see [this]. I expected [that]. Find the cause and explain it before you fix it." |
| A new feature | "Add [feature]. Change as few files as possible. Tell me how to test it in under a minute." |
| Something you don't understand | "Explain this file to a beginner, section by section." |
| Before you finish | "Review your own changes. What could break, and what did you not test?" |

Compare "make it better" with "make the buttons at least 44 pixels tall and keep the colours". The second one can be checked, so Claude can check it too.

### Which commands should you learn first?

- `/help` shows what is available.
- `/clear` starts a fresh conversation. Use it for each new task.
- `/rewind` undoes edits.
- `/init` writes a first `CLAUDE.md`, a file of notes about your project that Claude reads each time. Wait until the project has more than one file.
- **Esc** stops Claude in the middle of a turn.
- `claude -c`, typed in the terminal, continues your last conversation in that folder.

## Why is Claude Code not working?

Check two things first: did you paste the line for your own system, and did you open a new window after the install? [Anthropic's fix list](https://code.claude.com/docs/en/troubleshoot-install) covers many more cases.

| What you see | Cause | Fix |
| --- | --- | --- |
| `claude` is not recognized, or command not found | The terminal can't find the program yet | Open a new window. If it still fails, follow the PATH steps in the fix list |
| `irm` is not recognized | You are in the older Command Prompt | Open PowerShell and paste the line again |
| `&&` is not a valid statement separator | You pasted the Command Prompt line into PowerShell | Use the PowerShell line above |
| The script's text appears, but nothing installs | You left out the end of the line | Copy it all, including `iex` |
| The browser doesn't open for sign-in | The link was blocked | Press `c` to copy the link, then paste it into a browser |
| It keeps making the same mistake | The chat is full of failed attempts | Type `/clear` and write one better prompt |

## When should you not use Claude Code?

Don't use it alone for anything that handles payments, passwords or other people's private data, unless someone with experience reviews the work. A page can look right and still be unsafe.

Skip it too if you only want text or ideas, because the normal chat is simpler. And if your goal is to connect apps, such as saving email replies as drafts, a visual tool may be quicker. The [n8n tutorial](/blog/tutorials/n8n-ai-email-assistant) shows that route.

When the basics feel easy, read the [Claude Code best practices](/blog/build/claude-code-best-practices). Claude Code can also do work that isn't an app. [Editing reels with Claude](/blog/build/edit-reels-with-claude) is one example. To understand why it plans, acts and checks in a loop, read [what an AI agent is](/blog/learn/what-is-an-ai-agent). And when your bill splitter works, show it to someone, in [Modern AI Society](/community) or at your next dinner.
