---
title: "AI engineer interview questions, with short strong answers"
seoTitle: "25 AI Engineer Interview Questions and Answers (2027)"
description: "25 AI engineer interview questions with short strong answers on RAG, agents, evaluation and safety, plus one worked system design with real cost numbers."
category: careers
hub: ai-careers
primaryKeyword: ai engineer interview questions
secondaryKeywords: [ai engineer interview questions and answers, ai interview questions, generative ai interview questions, llm interview questions, rag interview questions, agentic ai interview questions, ai agent interview questions, ai engineer system design interview, llm system design interview, ai engineer interview preparation, how to prepare for ai engineer interview, ai engineer coding interview, ai engineer interview questions for freshers, entry level ai engineer interview, senior ai engineer interview questions, llm evaluation interview questions, prompt injection interview question, rag vs fine-tuning interview question, vector search interview questions, recall at k python, llm cost interview question, questions to ask at the end of an ai interview, can you use ai in an interview, ai engineer behavioral questions, ai engineer take home assignment]
geoKeywords: [AI engineer interview questions in India, AI engineer interview questions in the USA, AI engineer interview questions in the UK]
imageAlt: "AI engineer interview questions: a chat asking when you would not use RAG, with a short answer"
dek: "Most AI engineer interview questions test six things: how language models behave, retrieval, agents, evaluation, running systems for real users, and how you explain choices. Below are 25 questions with short answers to say in your own words, one system design worked through with costs, and good questions to ask back."
takeaways:
  - "In 120 AI engineer adverts, agents, production and evaluation came up far more often than fine-tuning."
  - "A strong answer gives a choice, the reason and the limit, in under a minute."
  - "For any wrong answer in a retrieval system, check first whether the right passage was found."
  - "In system design, start with the users and the cost of a mistake, before you name a tool."
goal: community
emailList: weekly
emailOffer: Get the free AI starter kit
emailOfferText: Six free courses, tools to try, prompts to copy and a plan for your first week.
faq:
  - q: "How do I prepare for an AI engineer interview in one week?"
    a: "Spend two days on retrieval and evaluation, two on agents and safety, and one on writing plain Python without help. Use the last two to rehearse your own project and one system design aloud. Skip topics the advert never mentions."
  - q: "Do AI engineer interviews include normal coding questions?"
    a: "Many do, because the work is mostly software. Expect plain Python, working with an API and reading somebody else's code. Ask the recruiter which language and format each round uses."
  - q: "Can I use ChatGPT or Claude during an interview?"
    a: "Only if the company says so. Anthropic, for example, encourages using AI to prepare, but asks for no AI in live interviews unless it tells you otherwise. Rules differ, so ask in writing before the first round."
  - q: "What do interviewers ask freshers?"
    a: "Expect the basics, simple Python and long questions about one project you built. They want to know that you understand your own code and can say what went wrong. A small project you can explain fully helps more than a large one you copied."
  - q: "How much maths do I need?"
    a: "For product-focused roles you should understand averages, probability and what a similarity score means. Roles that train models go much deeper into linear algebra and optimisation. The advert usually shows which kind it is."
  - q: "What if I don't know the answer?"
    a: "Say which part you don't know, then explain how you would find out. Guessing with confidence is the habit AI teams worry about most, in models and in people."
summary: "Pick the five questions you find hardest and answer them aloud using a project of your own. If you can also explain one design with its costs and limits, you are ready for most of the conversation."
sources:
  - title: "Building effective agents (Anthropic)"
    url: https://www.anthropic.com/research/building-effective-agents
  - title: "Introducing Contextual Retrieval (Anthropic)"
    url: https://www.anthropic.com/research/contextual-retrieval
  - title: "LLM01:2025 Prompt Injection (OWASP)"
    url: https://genai.owasp.org/llmrisk/llm01-prompt-injection/
  - title: "Lost in the Middle: How Language Models Use Long Contexts (arXiv)"
    url: https://arxiv.org/abs/2307.03172
  - title: "Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks (arXiv)"
    url: https://arxiv.org/abs/2005.11401
  - title: "Faithfulness metric (Ragas documentation)"
    url: https://docs.ragas.io/en/stable/concepts/metrics/available_metrics/faithfulness/
  - title: "Claude API pricing (Anthropic)"
    url: https://platform.claude.com/docs/en/about-claude/pricing
  - title: "Guidance on candidates' AI usage (Anthropic)"
    url: https://www.anthropic.com/candidate-ai-guidance
published: 2026-12-25
status: published
---

You can't memorise your way through this interview. The follow-up is nearly always "and why did you choose that?", so each answer below is short and leaves room for your own project.

Read a question, cover the answer, and say yours aloud first.

## What do AI engineer interviews really test?

They test whether you can build something useful on top of an AI model and keep it working. To see what employers care about, the public job boards of 183 technology companies were read on 24 December 2026. They held 120 different adverts for AI engineers at 49 companies.

| Topic in the advert | Adverts out of 120 | What to prepare |
| --- | --- | --- |
| Production (live systems) | 104 | Failures, monitoring, cost |
| Agents | 103 | Tools, limits, approvals |
| Python | 89 | Plain functions without a framework |
| Evaluation | 84 | Test sets, scoring, error review |
| Customers | 82 | Explaining choices simply |
| Retrieval or RAG | 58 | Search quality, wrong answers |
| Fine-tuning | 25 | When it is worth doing |

This sample is mostly technology companies, so check it against your own advert. If you are short of time, prepare from the top of the table down.

## Which questions cover the basics?

These five check that you know how a language model behaves. A large language model (LLM) is a program trained on huge amounts of text that predicts what text should come next.

### 1. What is a token, and why should you care?

A token is a small piece of text, often part of a word, that the model reads or writes. You pay per token, and long inputs and outputs take more time. So token counts shape both your bill and your speed.

### 2. What is a context window, and why not fill it?

The context window is the most text a model can consider in one request. Filling it costs more and can hurt quality. A [2023 study of long inputs](https://arxiv.org/abs/2307.03172) found that models used information at the start or end better than information in the middle. Newer models may do better, so I would test it on my own task.

### 3. Why do models make things up?

A model produces likely text, and likely text isn't always true. You reduce the problem by giving it trusted sources, asking for citations, allowing "I don't know", and checking answers against the source. You can't promise to remove it.

### 4. What does temperature change?

Temperature controls how varied the model's word choices are. Lower values suit extraction and classification. Even a low setting doesn't guarantee the same answer every time, and some models don't let you change it.

### 5. How do you get reliable structured output?

Give the model a schema, which is a fixed description of the fields and types you expect. Then validate the result in your own code. If validation fails, retry once with the error message, and send it to a person if it fails again.

## What RAG interview questions should you expect?

Expect to explain how you find the right text and how you know you found it. Retrieval-augmented generation (RAG) means searching your own documents first, then giving the best passages to the model with the question. The name comes from a [2020 research paper](https://arxiv.org/abs/2005.11401).

### 6. When would you choose RAG over fine-tuning?

Choose RAG when the answers depend on facts that change or must be cited. Fine-tuning means training an existing model further on your examples, and it suits a stable style, format or narrow task. Try a clear prompt before either one.

### 7. How do you split documents into chunks?

Start with the document's own structure, such as headings and list items, so each chunk makes sense alone. Keep the title and date with every chunk. Then compare two or three sizes on real questions, because no size is best for all documents.

### 8. Why combine keyword search and vector search?

Vector search compares meaning, so "money back" can find "refund". Keyword search is better for exact things such as an error code or product number. Using both covers more questions, at the price of one more part to maintain.

### 9. What does a reranker do?

A reranker is a second model that sorts the search results again by how well they fit the question. In [Anthropic's own tests](https://www.anthropic.com/research/contextual-retrieval), adding context to chunks and using both searches cut failed retrievals by 49 percent, and adding a reranker brought that to 67 percent. Mention the cost too: it adds a step, so it adds delay.

### 10. The answer is wrong. Where do you look first?

Look at the passages that were retrieved. If the right one is missing, fix the search, the chunks or the documents. If it is there and the answer is still wrong, work on the prompt or the model.

## What agent questions come up?

Interviewers want to hear when you would avoid an agent as much as how you would build one. An [AI agent](/blog/learn/what-is-an-ai-agent) is a system where the model chooses its next step and uses tools to reach a goal.

### 11. What is the difference between a workflow and an agent?

In a workflow your code fixes the path. In an agent the model decides the path while it runs. [Anthropic's guide](https://www.anthropic.com/research/building-effective-agents) advises starting with the simplest solution and adding complexity only when needed, which is a good line to defend.

### 12. How do you design a good tool for an agent?

Give it one job, a clear name, few inputs and error messages the model can act on. "Date must be YYYY-MM-DD" helps, while "Error 400" doesn't. Keep reading and changing data in separate tools, so you can protect the second kind.

### 13. How do you stop an agent from running forever?

Set hard limits in code for steps, time and money. Stop it if it repeats the same call with the same inputs. When a limit is reached, save the state and hand over to a person with a short note on what was tried.

### 14. What is MCP?

The Model Context Protocol (MCP) is an open standard for connecting AI applications to tools and data. You [write one server](/blog/tutorials/how-to-build-an-mcp-server) for a system and any app that supports MCP can use it. It doesn't make a tool safe, so permissions are still your job.

## How do you answer evaluation questions?

Talk about real examples first and scores second. Evaluation, often shortened to "evals", means testing the quality of AI output in a way you can repeat.

### 15. How would you build your first test set?

Collect 30 to 50 real questions, including rare and awkward ones, and have someone who knows the subject write the correct answers. Add every new failure from live use. Keep some questions aside, so you don't tune the system to the test.

### 16. What is faithfulness?

Faithfulness measures whether the answer is supported by the retrieved text. [Ragas](https://docs.ragas.io/en/stable/concepts/metrics/available_metrics/faithfulness/), an open-source evaluation library, divides supported claims by all claims. An answer with four claims, three of them supported, scores 0.75. A faithful answer can still be wrong if the source is out of date.

### 17. Can you let a model grade another model?

Yes, after you check the grader against people. Have a person mark a sample, compare the two, and read the cases where they disagree. Use a narrow question with a yes or no answer, because "rate this from 1 to 10" gives scores that drift.

### 18. Write a function that measures retrieval quality

Recall at k is the share of questions where the right passage appears in the first k results. This version assumes one right passage per question:

```python
def recall_at_k(results, answers, k):
    """Share of questions whose right passage is in the top k results."""
    hits = sum(1 for q, right in answers.items() if right in results[q][:k])
    return hits / len(answers)

# results: passage IDs the search returned, best first
results = {
    "refund window": ["p7", "p2", "p9"],
    "opening hours": ["p4", "p1", "p3"],
    "change address": ["p5", "p8", "p6"],
    "cancel order": ["p9", "p3", "p2"],
}
# answers: the passage a person marked as correct
answers = {
    "refund window": "p2",
    "opening hours": "p4",
    "change address": "p6",
    "cancel order": "p1",
}

for k in (1, 3):
    print(f"recall@{k}: {recall_at_k(results, answers, k):.2f}")
```

It prints `recall@1: 0.25` and `recall@3: 0.75` (run on Python 3.14.7, December 2026). Then say what the numbers tell you. The right passage is usually found but rarely first, so a reranker is worth trying. "Cancel order" is never found, so check whether that document was loaded at all.

## What will they ask about production and safety?

They will ask what happens on a bad day. Have one clear example ready for cost, one for attacks and one for failure.

### 19. How would you cut cost and delay?

Measure each step first. After that, shorten the input, send easy requests to a smaller model, cache repeated text and stream the reply so people see it sooner. Run your test set again after every change, because cheaper is only good if quality holds.

### 20. What is prompt injection, and can you prevent it?

Prompt injection is text that tricks a model into following an attacker's instructions, for example hidden inside an email. [OWASP](https://genai.owasp.org/llmrisk/llm01-prompt-injection/), a security non-profit, says it is unclear whether any foolproof prevention exists. So limit the damage: give the system few permissions, keep outside text separate, and ask a person to approve risky actions.

### 21. How do you handle personal data?

Send only the fields the task needs, and remove the rest before the request. Know where the provider stores data and for how long. Logs need the same care, because full prompts often end up there.

### 22. What do you watch after launch?

Watch errors, delay, cost per request, how often people take over, and a weekly sample of real conversations. Fix the model version where you can. When you upgrade, run the test set on both versions before you switch.

## Which questions are about you and your work?

Expect these in almost any format, from the first call to the final round. Use the same project for all of them, so the interviewer can go deeper.

### 23. Tell me about something that went wrong

Name the failure, how you noticed, what you changed and how you checked the fix. Choose a real one. "I worked too hard on it" tells them nothing.

### 24. When would you advise against AI?

When a rule or a normal search solves it, when nobody can check the output, or when one mistake is very expensive. Calculating tax from a fixed table is ordinary code. Reading a messy letter to find the tax number is a better use of a model.

### 25. Explain your project to a customer who isn't technical

Say what the person does today, what changes for them and what they still have to check. Leave out model names. A line like "It writes the first reply, and your team approves it" is enough.

## How do you answer a system design question?

Work in a fixed order: users, risk, data, design, cost, testing. Say your assumptions aloud and let the interviewer correct them.

**The question:** "Design an assistant that answers customer questions for an online shop." All volumes below are example numbers.

1. **Users and risk.** Shoppers ask about delivery, returns and orders. A wrong refund promise costs money, so the assistant explains the policy but can't approve refunds.
2. **Data.** Help pages change weekly, so they go into a search index. Order status comes live from the shop's system.
3. **Design.** A small model sorts each question. Policy questions use RAG with citations. Order questions use one read-only tool, after the customer is signed in. Everything else goes to a person.
4. **Cost.** Assume 10,000 questions a day, with 3,500 input and 300 output tokens each. In 30 days that is 1,050 million tokens in and 90 million out.
5. **Testing.** Fifty real questions before launch, a small share of traffic first, and a daily count of how often staff take over.

Here is step 4 with [Claude API prices](https://platform.claude.com/docs/en/about-claude/pricing) as of December 2026:

| Option | Price per million tokens, in and out | Example cost for 30 days |
| --- | --- | --- |
| Haiku 5.5 for everything | $0.10 and $0.50 | $150 |
| Sonnet 5.6 for everything | $2 and $10 | $3,000 |
| 80 percent Haiku, 20 percent Sonnet | Mixed | $720 |

The sorting step and retries add a little on top. The useful conclusion is the next question you ask: does the test set show that the larger model is better on that 20 percent? If it doesn't, you don't need it.

## What should you ask the interviewer?

Ask things that show how the team really works. Two or three are enough.

- How do you decide that an AI feature is good enough to release?
- What was your last serious failure, and what changed afterwards?
- Who reads the real conversations or outputs, and how often?
- What would you want this person to have finished after three months?

If nobody can answer the first one, you may be the person who has to build that process. That can be a great job, but you should know before you accept it.

## Who should prepare differently?

This list fits people who build products with existing models. For a research or model training role, spend your time on maths, training methods and papers instead. For a first job, go deep on one project before you study all 25 answers.

For pay, see what the data says about [AI engineer salaries](/blog/careers/ai-engineer-salary). If you don't have a project yet, follow the [steps to becoming an AI engineer](/blog/careers/how-to-become-an-ai-engineer) or build [a small email assistant in n8n](/blog/tutorials/n8n-ai-email-assistant) and learn to explain every part. Practising with another person also helps more than reading, and [a community of people learning AI](/community) is a good place to find a partner.
