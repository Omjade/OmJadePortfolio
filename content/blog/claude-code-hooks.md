---
title: "Claude Code hooks: three useful ones, with full scripts"
seoTitle: "Claude Code Hooks: 3 Useful Examples with Scripts"
description: "Claude Code hooks explained in plain words: what they are, which events matter, how exit codes work, and three tested scripts that need no extra tools."
category: build-in-public
hub: vibe-coding
primaryKeyword: claude code hooks
secondaryKeywords: [what are claude code hooks, claude code hooks examples, claude code hooks tutorial, claude code hooks list, claude code hook events, claude code pretooluse hook, claude code posttooluse hook, claude code stop hook, claude code settings.json hooks, claude code hooks windows, claude code hooks node, claude code hooks exit code 2, claude code hooks not working, claude code hooks matcher, claude code hooks vs skills, claude code hooks vs claude.md, claude code block file edit, claude code protect env file, claude code run tests automatically, claude code format on save, claude code notification hook, are claude code hooks safe, how to test claude code hooks, disable claude code hooks]
geoKeywords: [Claude Code hooks tutorial in English, Claude Code hooks for developers in India, Claude Code hooks for teams in Germany]
imageAlt: "Claude Code hooks in three steps: an edit triggers a hook, and the result is checked"
dek: "Claude Code hooks are small scripts that Claude Code runs by itself at fixed moments, such as before a file is edited or when Claude wants to finish. You add them to a settings file. A hook can block an action, report a problem back to Claude, or do a routine job every time."
takeaways:
  - "A hook always runs at its event. An instruction in CLAUDE.md is only advice."
  - "Exit code 2 is the one that blocks. Exit code 1 normally lets the action go ahead."
  - "PreToolUse can stop an edit. PostToolUse can only report on it afterwards."
  - "Test a hook by piping sample JSON into the script before you add it to your settings."
goal: product
emailList: weekly
emailOffer: Get the free AI starter kit
emailOfferText: Six free courses, tools to try, prompts to copy and a plan for your first week.
faq:
  - q: "Are Claude Code hooks safe?"
    a: "A hook runs with all the rights of your own user account, so a bad script can delete or send files. Read every hook before you add it, above all in a project you downloaded. In a normal session, Claude Code holds back hooks from settings files until you say you trust the folder."
  - q: "Do hooks cost tokens?"
    a: "A command hook is a normal script on your computer, so running it uses no tokens. Text that it sends back to Claude does count, and so does the extra work Claude does to fix the problem. Prompt and agent hooks ask a model, so they use tokens each time."
  - q: "Can I write hooks in Python?"
    a: "Yes. A command hook can run any program that reads standard input and returns an exit code. Python, Node.js and shell scripts all work. Pick the language that everybody on the project already has installed."
  - q: "Do hooks work in subagents?"
    a: "Yes. Hooks from your settings files also run when a subagent uses a tool. The input then includes an agent_id and an agent_type, so your script can tell which helper made the call."
  - q: "How do I turn off all hooks for a moment?"
    a: "Set disableAllHooks to true in your settings file. There is no switch for a single hook, so to stop only one you remove its entry. Hooks set by a company administrator stay on."
  - q: "Can a hook approve things automatically?"
    a: "A PreToolUse hook can answer allow and skip the normal question. It can't override a deny rule in your settings. Be careful with this, because an approval that is too wide removes the moment when you would have noticed a mistake."
summary: "Start with one hook for one rule that has no exceptions. Test it with sample JSON, add it to the project settings, then watch it for a week before you write a second one."
sources:
  - title: "Hooks reference (Claude Code Docs)"
    url: https://code.claude.com/docs/en/hooks
  - title: "Automate actions with hooks (Claude Code Docs)"
    url: https://code.claude.com/docs/en/hooks-guide
  - title: "Configure permissions (Claude Code Docs)"
    url: https://code.claude.com/docs/en/permissions
  - title: "Best practices for Claude Code (Claude Code Docs)"
    url: https://code.claude.com/docs/en/best-practices
published: 2026-12-25
status: published
---

You can ask Claude nicely never to touch a file, and it will listen nearly every time. A hook is for the cases where "nearly" isn't good enough.

Below are three complete hooks. They need only Node.js, so there is no extra tool to install, and they are written to work on Windows, Mac and Linux.

## What are Claude Code hooks?

Claude Code hooks are commands that Claude Code runs automatically at certain moments of a session. **Claude Code** is Anthropic's coding agent (here is [how it compares with Cursor](/blog/tools/claude-code-vs-cursor)), which edits files and runs commands on your computer. Each moment is called an **event**, such as "a tool is about to be used" or "Claude has finished answering".

Think of the door sensor in a shop. Nobody has to remember to ring the bell. The door opens, the bell rings.

The program runs your hook, not the AI model. So it happens whether or not Claude remembers the rule. If words like tool and agent are new to you, read [what an AI agent is](/blog/learn/what-is-an-ai-agent) first.

### Hooks vs CLAUDE.md vs skills: which one do you need?

| You want | Use | Always happens? |
| --- | --- | --- |
| Claude to know a preference | CLAUDE.md | No, it is advice |
| Claude to follow a longer procedure when it fits | A skill | No, Claude decides |
| To stop access to a file or a command | A permission rule | Yes, for the calls it covers |
| To run your own check or action at a fixed moment | A hook | Yes |

## Which hook events matter?

The [hooks reference](https://code.claude.com/docs/en/hooks) lists 35 events, as of December 2026. Most people need five of them:

| Event | When it runs | Can it block? | Good for |
| --- | --- | --- | --- |
| `SessionStart` | A session begins or resumes | No | Giving Claude fresh facts |
| `PreToolUse` | Before Claude uses a tool | Yes | Protecting files, checking commands |
| `PostToolUse` | After a tool has worked | No, it has already happened | Formatting, style checks |
| `Notification` | Claude Code wants your attention | No | A sound or a message |
| `Stop` | Claude is about to finish | Yes | "Not until the check passes" |

A **matcher** narrows an event to certain tools. `Edit|Write` means "only when Claude edits or writes a file". Matchers care about capital letters, so `edit` does not work.

### How does a hook answer Claude Code?

Claude Code sends the details to your script as JSON, a simple text format for data. Your script answers with an **exit code**, the number every program returns when it ends.

- **0** means all is fine. The action continues.
- **2** means stop. The text your script wrote to the error output goes to Claude as the reason.
- **1, or any other number**, counts as a broken hook. The action normally goes ahead anyway.

The last point catches nearly everyone, because 1 is the usual code for "failed". A guard that ends with 1 guards nothing.

## How do you add a hook?

Hooks live in a settings file. Use `.claude/settings.json` in the project to share them with your team, or `~/.claude/settings.json` in your home folder for all your projects. The three scripts below go into `.claude/hooks/`, and this is the whole settings file:

```json
{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Edit|Write",
        "hooks": [
          {
            "type": "command",
            "command": "node",
            "args": ["${CLAUDE_PROJECT_DIR}/.claude/hooks/protect-files.mjs"],
            "onFailure": "block"
          }
        ]
      }
    ],
    "PostToolUse": [
      {
        "matcher": "Edit|Write",
        "hooks": [
          {
            "type": "command",
            "command": "node",
            "args": ["${CLAUDE_PROJECT_DIR}/.claude/hooks/check-text.mjs"]
          }
        ]
      }
    ],
    "Stop": [
      {
        "hooks": [
          {
            "type": "command",
            "command": "node",
            "args": ["${CLAUDE_PROJECT_DIR}/.claude/hooks/check-before-stop.mjs"],
            "timeout": 180
          }
        ]
      }
    ]
  }
}
```

If you already have a settings file, add these events to it instead of replacing it. Two details are worth knowing:

- Splitting `command` and `args` starts Node.js directly, without a shell. Folder names with spaces then cause no trouble.
- `"onFailure": "block"` also stops the edit when the script itself crashes or takes too long. It needs Claude Code 2.1.295 or later.

## Hook 1: how do you protect files from edits?

This `PreToolUse` hook stops edits to three kinds of files: secret keys, the npm lock file and old database migrations. A migration is a script that has already changed the live database, so editing it later changes nothing except the truth.

Save it as `.claude/hooks/protect-files.mjs`:

```js
// PreToolUse: stop edits to files that must not change by hand.
import { readFileSync } from "node:fs";

let input;
try {
  input = JSON.parse(readFileSync(0, "utf8"));
} catch {
  console.error("Blocked: the hook could not read its input.");
  process.exit(2);
}

const file = (input.tool_input?.file_path ?? "").replaceAll("\\", "/");
const rules = [
  [/\/\.env(\.(?!example$)[^/]+)?$/, "it holds secret keys"],
  [/\/package-lock\.json$/, "npm writes this file, run npm install instead"],
  [/\/migrations\//, "old migrations never change, add a new one"],
];

const hit = rules.find(([pattern]) => pattern.test(file));
if (hit) {
  console.error(`Blocked: ${file} is protected because ${hit[1]}.`);
  process.exit(2);
}
```

The reason in each rule is written for Claude. "Run npm install instead" tells it what to do next, so it doesn't try the same edit again. The line with `replaceAll` turns Windows backslashes into normal slashes. Without it, the rules would never match on Windows.

As written, the last rule also stops *new* files in a migrations folder. If Claude should be able to add those, let the script pass when the file doesn't exist yet.

**Know the limit.** This hook watches the edit tools only. Claude could still change a file with a shell command. For secrets, add a deny rule such as `Read(./.env)` under [permissions](https://code.claude.com/docs/en/permissions) as well.

## Hook 2: how do you check text after every edit?

This `PostToolUse` hook reads a content file straight after Claude changed it. It looks for long dashes and unfinished text, and tells Claude which lines to fix. The idea comes from this website. Its rules say no long dashes, and its blog loader stops the build when a post contains one. A hook finds the same problem minutes earlier.

Save it as `.claude/hooks/check-text.mjs`:

```js
// PostToolUse: check the house style of a text file right after an edit.
import { existsSync, readFileSync } from "node:fs";

const input = JSON.parse(readFileSync(0, "utf8"));
const file = (input.tool_input?.file_path ?? "").replaceAll("\\", "/");
if (!/\/content\/.+\.md$/.test(file) || !existsSync(file)) process.exit(0);

const problems = [];
readFileSync(file, "utf8").split(/\r?\n/).forEach((line, i) => {
  if (/[\u2013\u2014]/.test(line)) problems.push(`line ${i + 1}: long dash`);
  if (/\[TODO\]|lorem ipsum/i.test(line)) problems.push(`line ${i + 1}: unfinished text`);
});

if (problems.length) {
  console.error(`Fix these in ${file}:\n${problems.join("\n")}`);
  process.exit(2);
}
```

Exit code 2 can't undo the edit here, since the file is already saved. It puts the list in front of Claude, which can then repair the lines. Change the two patterns to your own rules: a product name people misspell, a banned word, a price that must not appear.

The same event is the usual place for a code formatter. The [official hooks guide](https://code.claude.com/docs/en/hooks-guide) has a one-line example for Prettier.

## Hook 3: how do you stop Claude from finishing too early?

This `Stop` hook runs your type check when Claude wants to finish. If the check fails, Claude gets the error and goes back to work. It does nothing when no TypeScript file has changed, so a simple question stays fast.

Save it as `.claude/hooks/check-before-stop.mjs`:

```js
// Stop: Claude may not finish while the type check fails.
import { readFileSync } from "node:fs";
import { execSync } from "node:child_process";

const input = JSON.parse(readFileSync(0, "utf8"));
if (input.stop_hook_active) process.exit(0); // one extra round, then let go

const run = (cmd) => execSync(cmd, { cwd: process.env.CLAUDE_PROJECT_DIR, encoding: "utf8", stdio: "pipe" });

const changed = run("git status --porcelain --untracked-files=all");
if (!/\.(ts|tsx)"?$/m.test(changed)) process.exit(0); // no code changed

try {
  run("npm run typecheck");
} catch (error) {
  const output = `${error.stdout ?? ""}${error.stderr ?? ""}`.slice(-3000);
  console.log(JSON.stringify({ decision: "block", reason: `npm run typecheck fails. Fix it before you finish:\n${output}` }));
}
```

It needs a script called `typecheck` in your `package.json`. This one answers with JSON instead of exit code 2. Both ways work for `Stop`, and JSON keeps a long error message in one piece.

The line with `stop_hook_active` prevents an endless loop. It gives Claude one more round and then lets it stop, even if the check still fails. If you remove it, Claude Code has its own limit and ends the turn after eight blocks in a row without any tool use.

## How do you test Claude Code hooks before you trust them?

Pipe a small piece of JSON into the script and look at the exit code. You don't need a Claude session for that. In Git Bash, or in a Mac or Linux terminal:

```bash
echo '{"tool_name":"Edit","tool_input":{"file_path":"/app/.env.local"}}' | node .claude/hooks/protect-files.mjs
echo "exit $?"
```

```text
Blocked: /app/.env.local is protected because it holds secret keys.
exit 2
```

All three scripts were run this way on Node.js 24.19 under Windows, December 2026. These were the results:

| Script | Input | Result |
| --- | --- | --- |
| protect-files | `.env`, `.env.local`, `package-lock.json`, a migration | Exit 2, with the reason |
| protect-files | `.env.example`, `src/index.ts` | Exit 0 |
| protect-files | Text that isn't JSON | Exit 2 |
| check-text | A file with a long dash and `[TODO]` | Exit 2, with both line numbers |
| check-text | A clean file, or a file outside `content` | Exit 0 |
| check-before-stop | Type error in a changed file | A block answer with the compiler error |
| check-before-stop | The same error on the second round | No block |
| check-before-stop | Type check passes, or no code changed | No block |

These tests cover the scripts, not your settings file. After adding it, type `/hooks` in Claude Code to see whether the hooks are listed. Then ask Claude to add a comment to `package-lock.json` and see what happens.

## Why is my hook not working?

- **It isn't in the `/hooks` list.** Check the JSON for a missing or extra comma, and check the file location. If it is still missing, restart the session.
- **It is listed but never runs.** The matcher is probably wrong. Tool names are `Edit`, `Write` and `Bash`, with a capital first letter.
- **It runs but doesn't block.** The script ended with 1 instead of 2, or it crashed. Look for a "hook failed" notice.
- **It works on a Mac but not on Windows.** Look for paths with backslashes, or a script that expects a tool your computer doesn't have.
- **It blocks too much.** Print the file path in the message, so you can see what the rule matched.

## Who should leave hooks alone?

If you have used Claude Code for only a few days, wait. Write your rules in [CLAUDE.md](/blog/build/claude-md-file) first and see which ones Claude really misses. A hook is code you must maintain, and a slow one makes every edit slow.

Remember, too, that hooks in a shared project run on your teammates' computers. Tell them what each script does. The same care applies to other tools that act for you, such as the [email assistant built with n8n](/blog/tutorials/n8n-ai-email-assistant), where nothing is sent without a person.

Want to compare hooks with other builders? Bring yours to the [Modern AI Society community](/community). And if a company workflow needs guard rails like these, Jade AI Labs builds [AI agents](/labs/ai-agents) with them included.
