---
# DRAFT from the design copy. Needs Om's research, original example, sources and approval before publishing.
title: "What is an AI agent? A simple guide"
seoTitle: "What Is an AI Agent? A Simple Guide for Beginners"
description: "What is an AI agent? A plain-English guide to how AI agents differ from chatbots, how the agent loop works, where you already use them and how to build one."
category: learn-ai
hub: ai-agents
primaryKeyword: what is an ai agent
secondaryKeywords: [ai agent vs chatbot, how ai agents work, ai agent examples, build an ai agent]
dek: "An AI agent is an AI that doesn't just answer you; it takes steps to finish a task. Here is how it works, in plain words."
takeaways:
  - A chatbot answers questions. An AI agent plans steps and uses tools to finish a task.
  - "Agents work in a loop: look at the goal, pick a step, use a tool, check the result, repeat."
  - The software around the model decides which tools it can use and when it stops.
  - Good agents still need limits, and a person to approve important actions.
goal: community
emailList: course-7-days
emailOffer: Get the free AI agents starter guide
emailOfferText: The tools, prompts and first projects to build your own agent.
faq:
  - q: Is ChatGPT an AI agent?
    a: On its own it is a chatbot. When it can browse, run code or use apps to finish a task for you, it is working as an agent.
  - q: Can I build an agent without coding?
    a: Yes. No-code tools like n8n, Make and Zapier let you connect a model to your apps with drag-and-drop steps.
  - q: Are AI agents safe?
    a: They are as safe as their limits. Give them only the access they need, and keep a person approving anything that sends, pays or deletes.
summary: "Start small: pick one repetitive task, give an agent only the tools it needs, and keep yourself approving anything that matters."
sources: []
published: 2026-12-19
updated: 2026-12-19
status: draft
featured: true
startHere: 2
---

## Chatbot vs agent

When you ask a chatbot a question, it gives you an answer and stops. An agent gets a goal instead, like "book a table for four on Saturday", and works out the steps on its own: search, compare, fill the form, confirm.

Think of a chatbot as a friend who gives directions, and an agent as a friend who drives you there.

## How an agent works

Most agents repeat a simple loop. The model reads the goal, decides the next step, uses a tool such as a browser, a calculator or your calendar, looks at what happened, and decides again. It keeps going until the task is done or it hits a limit.

| | Chatbot | AI agent |
| --- | --- | --- |
| What it does | Answers | Acts |
| Steps | One reply | Many steps |
| Tools | None | Uses tools |
| Who finishes the task | You | The agent |

## Where you already use agents

Newer assistants can use your computer, browse the web or run errands for you. The idea is the same in each: a model, a set of tools, and a loop with limits.

## Build one yourself

The fastest way to understand agents is to build a small one: a new email comes in, the agent reads it, decides what it needs, updates a sheet and drafts a reply for you to approve.

1. A new email comes in.
2. The agent reads it and decides what it needs.
3. It updates a sheet.
4. It drafts a reply for you to approve.
