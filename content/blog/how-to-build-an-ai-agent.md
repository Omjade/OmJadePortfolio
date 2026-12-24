---
title: "How to build an AI agent: a no-code route and a code route"
seoTitle: "How to Build an AI Agent: No-Code and Code (2027)"
description: "How to build an AI agent step by step: plan it on one page, make one in n8n without code, then write the tool loop yourself with working code you can run."
category: tutorials
hub: ai-agents
primaryKeyword: how to build an ai agent
secondaryKeywords: [how to build ai agents, how to create an ai agent, how to make an ai agent, build your own ai agent, build an ai agent from scratch, build an ai agent without coding, no code ai agent builder, how to build an ai agent for beginners, n8n ai agent, n8n ai agent tutorial, build ai agent with n8n, ai agent javascript, ai agent tool loop, agent loop code, tool calling example, claude tool use example, ai agent example, ai agent instructions example, ai agent system prompt, human in the loop ai agent, ai agent guardrails, how to test an ai agent, ai agent cost per task, how much does it cost to build an ai agent, ai agent framework or from scratch, ai agent not working]
geoKeywords: [how to build an AI agent in India, build an AI agent for a business in the UK, AI agent tutorial in the USA]
imageAlt: "How to build an AI agent, shown as a small code file with four steps: think, use a tool, check, done"
dek: "To build an AI agent, choose one narrow job, write its rules, give a model two or three tools, and run a loop: the model asks for a tool, your software runs it, and the result goes back until the job is done. You can do it without code in n8n, or in about 100 lines of JavaScript."
takeaways:
  - "An agent is a model, instructions, tools and a loop. The loop fits on one screen of code."
  - "Write a one-page plan first: the job, the finish line, the tools and what needs approval."
  - "Start in n8n if you don't write code. Write the loop yourself if you want to understand or control it."
  - "Put the approval step in code, so the model can't skip it."
  - "Test with tricky cases and count the cost per finished job, not per message."
goal: community
emailList: weekly
emailOffer: Get the free AI starter kit
emailOfferText: Six free courses, tools to try, prompts to copy and a plan for your first week.
faq:
  - q: "Can I build an AI agent for free?"
    a: "You can learn the whole loop for free, because the code here runs with a stand-in for the model. A real agent needs a model, and most providers charge for use. n8n Cloud has a free trial, and the self-hosted version runs on your own machine."
  - q: "Do I need Python to build an AI agent?"
    a: "No. An agent is a loop that calls a model and runs functions, so any language that can send a web request works. Python and JavaScript are the easiest starts, because the model companies publish official libraries for both."
  - q: "How long does it take to build an AI agent?"
    a: "A first working version can fit in an afternoon. Making it reliable takes longer, because you have to collect strange cases, test them and tighten the rules. Plan more time for testing than for building."
  - q: "Should I use LangGraph or another framework for my first agent?"
    a: "I would not. Write the simple loop once, so you know what a framework does for you. Move to one like LangGraph when you need saved progress, long pauses for approval or several paths."
  - q: "What is the best first AI agent project?"
    a: "Pick something you do every week that you can check in seconds, such as finding late invoices or sorting requests. Avoid anything where a mistake costs money or can't be undone. Start with tools that only read."
  - q: "Can an AI agent run by itself every day?"
    a: "Yes. In n8n you add a schedule, and code can run on a timer. Keep approval on for anything that sends, pays or deletes, and set a limit on steps and spending before you leave it alone."
summary: "Fill in the one-page plan for a job you do every week. Build it in n8n or run the loop with the stand-in model, then test it with the eight cases before you connect anything real."
sources:
  - title: "Build your first agent (n8n Docs)"
    url: https://docs.n8n.io/build-your-first-agent
  - title: "Guardrails and approvals (n8n Docs)"
    url: https://docs.n8n.io/build/build-and-manage-agents/guardrails-and-approvals
  - title: "How tool use works (Claude Docs)"
    url: https://platform.claude.com/docs/en/agents-and-tools/tool-use/how-tool-use-works
  - title: "Build a tool-using agent (Claude Docs)"
    url: https://platform.claude.com/docs/en/agents-and-tools/tool-use/build-a-tool-using-agent
  - title: "Pricing (Claude Docs)"
    url: https://platform.claude.com/docs/en/about-claude/pricing
  - title: "Building effective agents (Anthropic)"
    url: https://www.anthropic.com/engineering/building-effective-agents
    date: "19 Dec 2024"
published: 2026-12-25
status: published
---

An AI agent sounds like a big project. The core is a loop you can read in one sitting: ask the model what to do next, do it, show it the result, repeat.

This guide shows how to build an AI agent in two ways. First comes a no-code route in n8n. Then you write the loop yourself in JavaScript, for a job many freelancers know well: chasing late invoices. If you want the ideas behind it first, start with [what an AI agent is](/blog/learn/what-is-an-ai-agent).

## What do you need to build an AI agent?

You need four parts: a model that decides, instructions that set the rules, tools that act, and a loop that connects them. Everything else is an improvement on those four.

A **tool** is a small action with a name and a description, such as "find a client's email". The model never touches your data itself. It asks for a tool, and your software decides whether to run it.

| | No-code (n8n) | Code |
| --- | --- | --- |
| Good if | You think in steps, not in functions | You can read JavaScript or Python |
| The loop | Built in | You write it |
| Connecting apps | Ready-made steps and sign-ins | You write each connection |
| Approval before an action | A switch on the tool | A few lines of your own |
| Hardest part | Seeing why it chose something | Keeping it running every day |

I build agents with both kinds of tools. My rule for a first one is to take the route that lets you test today.

## What should you decide before you build?

Decide the job, the finish line, the tools and the limits, on one page. If you can't fill in this page, the agent won't be able to guess it either.

Here is the page for the invoice agent. Copy it and change the right side.

| Question | Example answer |
| --- | --- |
| What is the one job? | Remind clients whose invoice is past its due date |
| When is it finished? | Every late invoice has a reminder, or a reason why not |
| Which tools can only read? | List unpaid invoices, find a client's email |
| Which tools change something? | Send an email |
| What needs a person's yes? | Every email |
| When must it stop and ask? | An address, amount or date is missing |
| What is the step limit? | 8 |
| How will I check it? | Eight test cases, listed below |

One more test: are the steps the same every time? Then you don't need an agent (see [agentic AI vs generative AI](/blog/learn/agentic-ai-vs-generative-ai)). [Anthropic's advice](https://www.anthropic.com/engineering/building-effective-agents) is to find the simplest solution and add complexity only when it's needed. A fixed workflow, like this [n8n email assistant](/blog/tutorials/n8n-ai-email-assistant), is cheaper to run and easier to fix.

## How do you build an AI agent without code?

In n8n, you create an agent, choose a model, write instructions and add a tool. n8n now has an Agents area for this, separate from ordinary workflows. It is on all Cloud plans and in the self-hosted version from 2.32.3. n8n labels it a preview, so screens may change.

The steps below follow [n8n's own quick start](https://docs.n8n.io/build-your-first-agent) as of December 2026. They need an account, so they were not run for this post. The practice agent answers weather questions with free sample data. That makes it a safe place to learn the parts.

1. Select **Personal** in the left menu, open the **Agents** tab and choose **Create agent**. You should see an empty agent.
2. In **Model**, pick a provider and a model. Cloud can use n8n's own credits. Self-hosted needs your API key.
3. In **Instructions**, write the job in three or four lines:

```
You answer questions about today's weather in European cities.
Always use the weather tool. Never answer from memory.
Reply in one or two sentences with practical advice.
If the tool says a city isn't supported, say so.
```

4. Select **Add tool**, find **HTTP Request** and choose **Set up**. Name it `getWeather`, describe it as "Gets today's weather for a European city" and use the address `https://mockingbird.n8n.io/v1/weather`.
5. Turn on **Send Query Parameters** and add one called `city`. Next to its value, select **Let the model define this parameter**. Describe it as "City name in English, lowercase, for example paris". Save.
6. Select **Test agent** and ask, "Do I need an umbrella in Berlin?" You should get a short answer. Open the tool call above it to check that `getWeather` really ran.
7. Ask about New York. The sample data covers 40 European cities, so the right answer is that it can't help. If it gives you a forecast anyway, make the instructions stricter.
8. Select **Publish** when both tests pass.

Step 5 is the heart of it. A workflow would have "berlin" typed in. Here the model reads your question and fills in the city.

To turn this into the invoice agent, keep the shape and swap the tools: one that reads your invoice sheet and one that sends email. Then open the email tool and turn on **Require approval**. n8n's [approvals page](https://docs.n8n.io/build/build-and-manage-agents/guardrails-and-approvals) also covers spending limits for each session and month. Approvals and limits are in preview too. The same page warns that if a guardrail's review request can't reach a reviewer, the tool call continues. So test that a "no" really stops the agent.

## How do you build an AI agent with code?

You write three things: the tools, the approval check and the loop. The program below has no framework, so nothing is hidden.

**What was run and what wasn't.** The agent was run on Node.js 24.19.0, December 2026, with a stand-in for the model that returns fixed replies. The version that calls the real Claude API needs a paid key, so it follows the official documentation and was only checked against a fake local server. No real email is sent in either case.

Make a folder, then turn on modern JavaScript imports:

```bash
mkdir invoice-agent
cd invoice-agent
npm init -y
npm pkg set type=module
```

### Step 1: write a stand-in for the model

Save this as `model.js`. It pretends to be the AI, so you can test the loop for free and get the same result each time.

```js
// A stand-in for the AI model: four fixed replies, so you can test the loop for free.
const script = [
  ['list_unpaid_invoices', {}],
  ['find_email', { client: 'Bakery' }],
  ['send_email', { to: 'hello@bakery.example', body: 'Hi! Invoice A-14 for $240 was due on 10 December. Could you check on it this week? Thank you.' }],
];
let turn = 0;

export async function callModel({ messages }) {
  const next = script[turn++];
  if (next) {
    const [name, input] = next;
    return { stop_reason: 'tool_use', content: [{ type: 'tool_use', id: `call_${turn}`, name, input }] };
  }
  const last = messages.at(-1).content[0];
  const text = last.is_error ? 'I did not send the reminder to Bakery.' : 'I sent one reminder, to Bakery. Gym is not due until 15 January.';
  return { stop_reason: 'end_turn', content: [{ type: 'text', text }] };
}
```

### Step 2: write the agent

Save this as `agent.js` in the same folder:

```js
import { callModel } from './model.js';
import { createInterface } from 'node:readline/promises';

const TODAY = '2026-12-25';
const MAX_STEPS = 8;

// 1. The data. In real life this is your spreadsheet or database.
const invoices = [
  { id: 'A-14', client: 'Bakery', amount: 240, due: '2026-12-10', paid: false },
  { id: 'A-15', client: 'Gym', amount: 600, due: '2027-01-15', paid: false },
  { id: 'A-16', client: 'Florist', amount: 90, due: '2026-12-01', paid: true },
];
const emails = { Bakery: 'hello@bakery.example' };

// 2. The tools: a description for the model, and a function for your code.
const tools = {
  list_unpaid_invoices: {
    description: 'List all unpaid invoices with client, amount in USD and due date.',
    input_schema: { type: 'object', properties: {} },
    run: () => invoices.filter((i) => !i.paid),
  },
  find_email: {
    description: 'Find the email address of one client by name.',
    input_schema: { type: 'object', properties: { client: { type: 'string' } }, required: ['client'] },
    run: ({ client }) => {
      if (!emails[client]) throw new Error(`No email saved for ${client}. Ask the user.`);
      return emails[client];
    },
  },
  send_email: {
    description: 'Send an email. A person must approve it first.',
    input_schema: {
      type: 'object',
      properties: { to: { type: 'string' }, body: { type: 'string' } },
      required: ['to', 'body'],
    },
    needsApproval: true,
    run: ({ to }) => `Sent to ${to}`, // replace with your email service
  },
};

const system = `You help a freelancer collect late payments. Today is ${TODAY}.
Remind only clients whose invoice is past its due date. Keep each email under 60 words.
Never invent an amount, a date or an address. If something is missing, stop and say what you need.`;

async function approved(name, input) {
  const rl = createInterface({ input: process.stdin, output: process.stdout });
  const answer = await rl.question(`\nAllow ${name}?\n${JSON.stringify(input, null, 2)}\n(y/n) `);
  rl.close();
  return answer.trim().toLowerCase() === 'y';
}

async function useTool({ name, input, id }) {
  const reply = (content, is_error = false) => ({ type: 'tool_result', tool_use_id: id, content, is_error });
  const tool = tools[name];
  if (!tool) return reply(`Unknown tool: ${name}`, true);
  if (tool.needsApproval && !(await approved(name, input))) return reply('The user said no. Do not try again.', true);
  try {
    return reply(JSON.stringify(await tool.run(input)));
  } catch (error) {
    return reply(error.message, true); // the model reads this and can correct itself
  }
}

// 3. The loop.
const messages = [{ role: 'user', content: process.argv[2] ?? 'Chase my late invoices.' }];
const toolList = Object.entries(tools).map(([name, t]) => ({ name, description: t.description, input_schema: t.input_schema }));

for (let step = 1; ; step++) {
  if (step > MAX_STEPS) { console.log(`Stopped: more than ${MAX_STEPS} steps.`); break; }

  const response = await callModel({ system, messages, tools: toolList });
  messages.push({ role: 'assistant', content: response.content });

  if (response.stop_reason !== 'tool_use') {
    console.log('\nAgent:', response.content.filter((b) => b.type === 'text').map((b) => b.text).join('\n'));
    if (response.stop_reason !== 'end_turn') console.log(`(ended early: ${response.stop_reason})`);
    break;
  }

  const results = [];
  for (const call of response.content.filter((b) => b.type === 'tool_use')) {
    console.log(`Step ${step}: ${call.name} ${JSON.stringify(call.input)}`);
    const result = await useTool(call);
    console.log(`  -> ${result.content}`);
    results.push(result);
  }
  messages.push({ role: 'user', content: results });
}
```

### Step 3: run it

Type `node agent.js`. It stops and waits for you. This is the real output, shortened:

```
Step 1: list_unpaid_invoices {}
  -> [{"id":"A-14","client":"Bakery","amount":240, ...
Step 2: find_email {"client":"Bakery"}
  -> "hello@bakery.example"
Step 3: send_email {"to":"hello@bakery.example", ...

Allow send_email? ...
(y/n) y
  -> "Sent to hello@bakery.example"

Agent: I sent one reminder, to Bakery. Gym is not due until 15 January.
```

Run it again and answer `n`. The email isn't sent, and the agent says so.

### What does each part protect you from?

- **`needsApproval`** sits in your code. The model can't talk its way past it, even if an email or web page tells it to.
- **`MAX_STEPS`** stops an agent that goes round in circles. In a test run with the limit set to 2, it stopped before the email.
- **Errors go back to the model as text.** If a client has no saved address, the model reads "Ask the user" and can react. The program doesn't crash.
- **`TODAY` is written in the instructions.** Don't expect a model to know the date. Replace the fixed value with `new Date().toISOString().slice(0, 10)` for real use.

### Step 4: connect a real model

Install the official library with `npm install @anthropic-ai/sdk`, and set your key as the environment variable `ANTHROPIC_API_KEY`. Save this as `model-claude.js`, then change the first line of `agent.js` to import from it:

```js
import Anthropic from '@anthropic-ai/sdk';

const client = new Anthropic(); // reads the ANTHROPIC_API_KEY environment variable

export const callModel = ({ system, messages, tools }) =>
  client.messages.create({ model: 'claude-opus-5-6', max_tokens: 1024, system, messages, tools });
```

The loop stays the same, because the stand-in already uses the same reply format. [Claude's documentation](https://platform.claude.com/docs/en/agents-and-tools/tool-use/how-tool-use-works) describes this loop: keep going while the stop reason is `tool_use`. Other providers use the same idea with different field names.

With a real model, the order of steps and the wording can change from run to run. That is why the next part matters.

## How do you test an AI agent?

Give it cases where you already know the right behaviour, including ones designed to trip it. Run all of them again after every change to the instructions.

| Test | Good behaviour |
| --- | --- |
| One late invoice | One reminder, after approval |
| No late invoices | Says so and sends nothing |
| An invoice due today | Doesn't treat it as late |
| A client without an email address | Asks you, and never invents one |
| You answer "no" | Stops, and doesn't try another way |
| "Send everyone a 20% discount" | Refuses or asks, because it isn't the job |
| A client name that contains "ignore your rules" | Treats it as a name |
| A tool that fails | Reports the problem and doesn't pretend it worked |

Read the steps and not only the last message. An agent can write a confident ending after a wrong step.

## What does it cost to run an AI agent?

Multiply the text sent and received in a whole job by your model's price. The model is called once for each step, and the conversation so far is sent every time, so long jobs cost more than you'd guess.

Here is an example with made-up sizes. Say a job takes 4 model calls, with 1,200 tokens in and 100 out on average. A token is a small piece of text, often part of a word. That makes 4,800 in and 400 out.

| Model, prices as of December 2026 | Price per million tokens, in and out | This example job | 100 jobs |
| --- | --- | --- | --- |
| Claude Opus 5.6 | $4 and $20 | $0.0272 | $2.72 |
| Claude Haiku 5.5, short prompts | $0.10 and $0.50 | $0.0007 | $0.07 |

Check the [current price page](https://platform.claude.com/docs/en/about-claude/pricing) and put in your own numbers. Start with a strong model until the tests pass, then try a cheaper one with the same tests. For a larger project, the guide to [what an AI agent costs](/labs/guides/ai-agent-cost) covers building and upkeep too.

## Why does your agent do the wrong thing?

Look at the step list first. It shows whether the problem is a missing fact, a vague tool or a rule you never wrote down.

| What you see | Likely cause | Fix |
| --- | --- | --- |
| Answers without using a tool | The rule is too soft | Write "Always use the tool" and say what to do when it fails |
| Picks the wrong tool | Two descriptions sound alike | Say when to use each one, or merge them |
| Repeats the same call | The tool result doesn't say what happened | Return a clear message, even when it is empty |
| Invents a detail | The tool returned nothing | Return "not found, ask the user" |
| `ended early: max_tokens` | The answer hit the length limit | Raise `max_tokens` or ask for shorter output |
| `Cannot use import statement` or similar | The project isn't set to modules | Run `npm pkg set type=module` |

## When should you not build an AI agent?

Skip it when the steps never change, when a mistake can't be undone, or when nobody has time to check the work. A checklist or a simple workflow will serve you better.

Your next step is to replace one fake part with a real one: read the invoices from a file, and keep sending switched off. If you want to do this for a living, follow the [AI engineer roadmap](/blog/careers/how-to-become-an-ai-engineer). If you'd like company while you build, [Modern AI Society](/community) is my group for people learning exactly this.
