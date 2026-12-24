---
title: "How to build an MCP server: a small one you can run today"
seoTitle: "How to Build an MCP Server in Node.js or Python"
description: "How to build an MCP server with the official SDK: working code in Node.js and Python, a real test, the setup for Claude and VS Code, and common errors."
category: tutorials
hub: ai-agents
primaryKeyword: how to build an mcp server
secondaryKeywords: [build an mcp server, build your own mcp server, mcp server tutorial, mcp server example, what is an mcp server, model context protocol tutorial, mcp server typescript, mcp server javascript, mcp server node js, mcp server python, build mcp server python, mcp typescript sdk v2, modelcontextprotocol server npm, mcp python sdk, fastmcp, mcp tools example, mcp inspector, test mcp server, connect mcp server to claude desktop, add mcp server to claude code, mcp server vs code, custom mcp server, local mcp server, mcp vs api, mcp server security, mcp server not working]
geoKeywords: [how to build an MCP server in India, MCP server development in the USA, MCP server tutorial in English]
imageAlt: "How to build an MCP server: an AI app connects to a server, which reads your data"
dek: "To build an MCP server, install the official Model Context Protocol SDK, register one or more tools with a name, a description and an input schema, and serve them over standard input and output. The example here searches a folder of notes, takes about 60 lines of JavaScript and runs on your own computer."
takeaways:
  - "An MCP server is a small program that gives AI apps named tools they can call."
  - "The current JavaScript package is @modelcontextprotocol/server, version 2. Many older tutorials use the version 1 package."
  - "Test the server with a client script first, before you connect it to an AI app."
  - "Never use console.log in a local server, because standard output carries the protocol."
  - "Limit what each tool can reach in code. A sentence in the description is not a lock."
goal: community
emailList: weekly
emailOffer: Get the free AI starter kit
emailOfferText: Six free courses, tools to try, prompts to copy and a plan for your first week.
faq:
  - q: "Do I need an API key to build an MCP server?"
    a: "No. The server only offers tools, and the AI app that connects to it brings the model. You need a key only if one of your tools calls a service that asks for one."
  - q: "Is it better to build an MCP server in Python or TypeScript?"
    a: "Use the language you already know. Both have an official SDK and both can offer the same tools. The Python version is shorter for simple tools, because it reads the inputs from your function."
  - q: "What is the difference between MCP and an API?"
    a: "An API is made for programmers, and each one works differently. MCP is one shared way for AI apps to find out which tools exist and call them. An MCP server can be a thin layer on top of an ordinary API."
  - q: "Can any AI app use my MCP server?"
    a: "Any app that supports MCP can connect, but not all of them can start a program on your computer. An app that runs on the web needs a remote server with its own address. Check the app's help page for what it accepts."
  - q: "How many tools should an MCP server have?"
    a: "Start with one or two. The model chooses from the names and descriptions it is given, so several similar tools are easy to mix up. Split a big server by job when tools start to overlap."
  - q: "Is it safe to run someone else's MCP server?"
    a: "Treat it like any program you download, because a local server runs with your user account's permissions. Check who publishes it, fix the version number, and give it access to one folder and not your whole disk."
summary: "Copy the server, run the test script and check that the blocked request really is blocked. Then replace the notes folder with one source you look things up in every week, keep it read-only and connect it to one AI app."
sources:
  - title: "Build your first server (MCP TypeScript SDK v2)"
    url: https://ts.sdk.modelcontextprotocol.io/v2/get-started/first-server
  - title: "Plug into a real host (MCP TypeScript SDK v2)"
    url: https://ts.sdk.modelcontextprotocol.io/v2/get-started/real-host
  - title: "Build an MCP server (Model Context Protocol)"
    url: https://modelcontextprotocol.io/docs/2026-07-28/develop/build-server
  - title: "Connect to local MCP servers (Model Context Protocol)"
    url: https://modelcontextprotocol.io/docs/2026-07-28/develop/connect-local-servers
  - title: "MCP Inspector (Model Context Protocol)"
    url: https://modelcontextprotocol.io/docs/2026-07-28/tools/inspector
  - title: "Troubleshooting (MCP TypeScript SDK v2)"
    url: https://ts.sdk.modelcontextprotocol.io/v2/troubleshooting
published: 2026-12-25
status: published
---

The official first example for MCP is a weather server. It teaches the idea well, but you may never open it again. The one here searches a folder of your own notes, so it stays useful.

This guide shows how to build an MCP server in JavaScript, test it with a real client, and connect it to an AI app. There is a shorter Python version too. All the server and test code was run on Windows 11 with Node.js 24.19.0 and Python 3.14.7, December 2026.

## What is an MCP server, in simple words?

An MCP server is a small program that offers tools to AI apps through the Model Context Protocol (MCP). MCP is an open standard, so one server can work with many apps.

Think of a restaurant. The AI model is the guest, the AI app is the waiter, and your server is the kitchen with a short menu. The guest can only order what is on the menu, and the kitchen decides how each dish is made.

A few words you will meet:

- **Host:** the AI app, such as Claude Desktop, VS Code or Cursor.
- **Client:** the part inside the host that talks to your server.
- **Tool:** one action the model can ask for, such as "search notes".
- **stdio:** short for standard input and output. The host starts your program on the same computer and they exchange text.

A server can also offer resources (data to read) and prompts (ready-made texts). Start with tools.

If a model choosing its own tools is a new idea for you, read [what an AI agent is](/blog/learn/what-is-an-ai-agent) first. It makes the rest easier.

## What do you need before you start?

You need Node.js 20 or newer and a code editor. You don't need an API key or a paid account to build and test.

Create a folder and install the packages. They stay inside this folder.

```bash
mkdir notes-mcp
cd notes-mcp
npm init -y
npm pkg set type=module
npm install @modelcontextprotocol/server @modelcontextprotocol/client zod
```

**You should see** a line that says packages were added. In December 2026 this installed version 2.6.0 of both MCP packages and version 4.6.7 of zod, which checks inputs.

Watch the package name. Version 2 of the SDK [uses separate packages](https://ts.sdk.modelcontextprotocol.io/v2/get-started/first-server). If a tutorial imports from `@modelcontextprotocol/sdk`, it uses version 1 and its code won't match this one.

Now make a folder called `notes` inside `notes-mcp`, with two small files.

`notes/clients.md`

```
# Clients

- Bakery: invoice 14 sent on Monday
- Gym: wants a new booking page
```

`notes/ideas.md`

```
# Ideas

Write a guide about invoice reminders.
```

## How do you build the MCP server?

You create a server, register each tool with a description and an input schema, and hand it to `serveStdio`. Save this as `server.js`:

```js
import { McpServer } from '@modelcontextprotocol/server';
import { serveStdio } from '@modelcontextprotocol/server/stdio';
import * as z from 'zod/v4';
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';

// The one folder this server may read.
const NOTES = path.resolve(process.env.NOTES_DIR ?? path.join(import.meta.dirname, 'notes'));

const text = (value) => ({ content: [{ type: 'text', text: value }] });
const problem = (value) => ({ ...text(value), isError: true });

async function noteNames() {
  const files = await readdir(NOTES, { withFileTypes: true });
  return files.filter((f) => f.isFile() && f.name.endsWith('.md')).map((f) => f.name);
}

function createServer() {
  const server = new McpServer({ name: 'my-notes', version: '1.0.0' });

  server.registerTool(
    'search_notes',
    {
      description: 'Search my Markdown notes for a word or phrase. Returns file names, line numbers and matching lines.',
      inputSchema: z.object({
        query: z.string().min(2).describe('Word or short phrase to look for, e.g. "invoice"'),
      }),
      annotations: { readOnlyHint: true },
    },
    async ({ query }) => {
      const hits = [];
      for (const name of await noteNames()) {
        const lines = (await readFile(path.join(NOTES, name), 'utf8')).split(/\r?\n/);
        lines.forEach((line, i) => {
          if (line.toLowerCase().includes(query.toLowerCase())) hits.push(`${name}:${i + 1}: ${line.trim()}`);
        });
      }
      if (hits.length === 0) return text(`No notes mention "${query}".`);
      return text(hits.slice(0, 20).join('\n'));
    },
  );

  server.registerTool(
    'read_note',
    {
      description: 'Read one full note. Use a file name returned by search_notes.',
      inputSchema: z.object({ file: z.string().describe('File name, e.g. "clients.md"') }),
      annotations: { readOnlyHint: true },
    },
    async ({ file }) => {
      const names = await noteNames();
      if (!names.includes(file)) return problem(`No note called "${file}". Available: ${names.join(', ')}`);
      return text(await readFile(path.join(NOTES, file), 'utf8'));
    },
  );

  return server;
}

serveStdio(createServer);
console.error(`my-notes server reading ${NOTES}`);
```

Run it with `node server.js`.

**You should see** one line that starts with `my-notes server reading`, and then nothing. That is correct: it is waiting for a client. Press Ctrl+C to stop it.

### Which lines matter most?

- **The descriptions.** The model picks a tool from its name and description, so write them for a reader who can't see your code. "Use a file name returned by search_notes" tells it the right order.
- **The input schema.** The SDK checks every call against it before your code runs. A bad call never reaches your files.
- **The list check in `read_note`.** It only opens names that are in the folder. A request for `../package.json` fails, even though that file exists.
- **`console.error` at the end.** Your messages must go there, because `console.log` writes into the same channel the protocol uses.

## How do you test an MCP server?

Call it with a small client before you connect any AI app. If something breaks later, you will know that the server is fine. Save this as `test.js`:

```js
import { Client } from '@modelcontextprotocol/client';
import { StdioClientTransport } from '@modelcontextprotocol/client/stdio';

const client = new Client({ name: 'test-client', version: '1.0.0' });
await client.connect(new StdioClientTransport({ command: 'node', args: ['server.js'] }));

try {
  const { tools } = await client.listTools();
  console.log('Tools:', tools.map((t) => t.name).join(', '));

  const calls = [
    ['search_notes', { query: 'invoice' }],
    ['read_note', { file: 'clients.md' }],
    ['read_note', { file: '../package.json' }],
    ['search_notes', { query: 'x' }],
  ];
  for (const [name, args] of calls) {
    const result = await client.callTool({ name, arguments: args });
    console.log(`\n${name} ${JSON.stringify(args)}${result.isError ? ' (error)' : ''}`);
    console.log(result.content[0].text);
  }
} finally {
  await client.close();
}
```

Run `node test.js`. The client starts the server for you. This is the real output, without the server's own start line and with the full note shortened:

```
Tools: search_notes, read_note

search_notes {"query":"invoice"}
clients.md:3: - Bakery: invoice 14 sent on Monday
ideas.md:3: Write a guide about invoice reminders.

read_note {"file":"clients.md"}
# Clients ...

read_note {"file":"../package.json"} (error)
No note called "../package.json". Available: clients.md, ideas.md

search_notes {"query":"x"} (error)
Input validation error: Invalid arguments for tool search_notes: query: Too small: expected string to have >=2 characters
```

The two errors are the good part. One is your own check, and the other comes from the schema. Both return readable text, so a model can correct itself and try again.

### Can you test it without writing a client?

Yes, with the [MCP Inspector](https://modelcontextprotocol.io/docs/2026-07-28/tools/inspector), the official test tool. This opens it in your browser:

```bash
npx @modelcontextprotocol/inspector node server.js
```

Connect, open the Tools tab and call `search_notes`. The Inspector asks for a recent Node.js release (24.22.1 or newer in the 24 line), so update Node if it complains.

## How do you connect it to Claude, VS Code or Cursor?

You give the app one command that starts your server: `node` plus the full path to `server.js`. These settings follow the official guides and were not run for this post, because each one needs the app and an account.

**Claude Desktop.** Open Settings, go to Developer and choose **Edit Config**. Add this with your own path, then [quit the app completely and start it again](https://modelcontextprotocol.io/docs/2026-07-28/develop/connect-local-servers):

```json
{
  "mcpServers": {
    "my-notes": {
      "command": "node",
      "args": ["C:\\Users\\you\\notes-mcp\\server.js"]
    }
  }
}
```

On Windows, write each backslash twice. On a Mac, use a path like `/Users/you/notes-mcp/server.js`. If the file already has other settings, add yours next to them and don't replace the whole file.

**Claude Code.** Run this once, then type `/mcp` in a session to check the connection:

```bash
claude mcp add my-notes -- node /full/path/to/notes-mcp/server.js
```

**VS Code and Cursor.** Both use a small JSON file in your project: `.vscode/mcp.json` or `.cursor/mcp.json`. The [official host guide](https://ts.sdk.modelcontextprotocol.io/v2/get-started/real-host) shows each one. In VS Code the outer name is `servers`, and in Cursor it is `mcpServers`.

Now ask, "Which client is waiting for an invoice?" **You should see** the app use `search_notes`, usually after asking you, and then an answer that mentions the bakery.

## Can you build an MCP server in Python?

Yes, and a simple one is shorter. The Python SDK reads the tool's name, description and inputs from an ordinary function. This version was run with the `mcp` package 2.4.1 and called by a JavaScript client like the one above.

```bash
python -m venv .venv
.venv\Scripts\python -m pip install mcp
```

On a Mac or Linux, use `.venv/bin/python` in place of `.venv\Scripts\python`. Save this as `server.py`, next to the `notes` folder:

```python
from pathlib import Path
from mcp.server import MCPServer

NOTES = Path(__file__).parent / "notes"
mcp = MCPServer("my-notes")

@mcp.tool()
def search_notes(query: str) -> str:
    """Search my Markdown notes for a word or phrase."""
    hits = [
        f"{f.name}:{n}: {line.strip()}"
        for f in sorted(NOTES.glob("*.md"))
        for n, line in enumerate(f.read_text(encoding="utf-8").splitlines(), 1)
        if query.lower() in line.lower()
    ]
    return "\n".join(hits[:20]) or f'No notes mention "{query}".'

if __name__ == "__main__":
    mcp.run(transport="stdio")
```

In the app settings, use the full path to the Python inside `.venv` as the command. Many older guides import a class called `FastMCP`. The current official guide uses `MCPServer` and asks for version 2 of the SDK.

## Why is your MCP server not working?

Run `node server.js` by hand first. If it doesn't print its one line and wait, fix that before you touch the app's settings.

| What you see | Cause | Fix |
| --- | --- | --- |
| `Unexpected token ... is not valid JSON` | A `console.log` or `print` wrote into the protocol | Use `console.error`, or `logging` in Python |
| `ENOENT ... notes` | The `notes` folder is missing or in another place | Create it next to `server.js`, or set `NOTES_DIR` under `env` in the app settings |
| The app shows no tools | Wrong or relative path, or the app wasn't fully closed | Use a full path, quit the app and open it again |
| `spawn node ENOENT` | The app can't find Node.js | Put the full path to `node` in `command` |
| The model never calls the tool | The description is vague, or VS Code isn't in Agent mode | Say when to use the tool, and check the mode |
| `Input validation error` | The model sent a wrong value | Add an example to `.describe()` |

One warning about the first row: a stray `console.log` doesn't always fail. In a quick test for this post, the official client skipped the extra line and carried on. The [SDK's troubleshooting page](https://ts.sdk.modelcontextprotocol.io/v2/troubleshooting) says a host can report it as an error. So a passing test doesn't prove your output is clean.

## How do you keep an MCP server safe?

Assume the model will one day send a bad request, and make the code refuse it. A local server runs with your own permissions, so it can do anything you can do.

- [ ] It reads one folder, set in the code or in `NOTES_DIR`.
- [ ] It has no write, delete or send tool until the read tools work well.
- [ ] Every input is checked, and long results are cut.
- [ ] No passwords or keys are in the notes it can read.
- [ ] The app still asks you before it calls a tool.

`readOnlyHint` is only a hint for the app. It doesn't stop your code from writing. Notes can also hold text copied from strangers, and that text may contain instructions aimed at the model. Keep a person between such text and any action that matters.

## When should you not build an MCP server?

Don't build one if a single script or a ready-made server does the job. MCP pays off when several AI apps need the same tool, or when you want to use it from a chat.

If other people must reach it, you need a remote server over HTTP with sign-in, which is a bigger project. If you want something to run by itself when an email arrives, an automation tool fits better, as in this [n8n tutorial](/blog/tutorials/n8n-ai-email-assistant).

Small tools like this are also good practice for work. The [AI engineer roadmap](/blog/careers/how-to-become-an-ai-engineer) shows where they fit, and you can share your server or ask for a review in [Modern AI Society](/community).
