---
title: "AI hallucinations: why AI makes things up and how to check"
seoTitle: "AI Hallucinations: Why They Happen, How to Check"
description: "AI hallucinations explained: what they are, why models guess, real cases from courts and companies, and a five-step checking routine you can copy and use."
category: learn-ai
hub: ai-tools
primaryKeyword: ai hallucinations
secondaryKeywords: [what are ai hallucinations, ai hallucination meaning, ai hallucination examples, why do ai models hallucinate, why does chatgpt make things up, chatgpt hallucinations, chatgpt fake citations, how to stop ai hallucinations, how to reduce ai hallucinations, how to prevent ai hallucinations, how to check ai answers, how to fact check chatgpt, how to spot ai hallucinations, types of ai hallucinations, ai hallucination rate, which ai hallucinates the least, llm hallucination, ai fake court cases, air canada chatbot case, mata v avianca, can ai hallucinations be fixed, does rag stop hallucinations, prompt to reduce hallucinations, ai hallucination vs error, ai accuracy]
geoKeywords: [AI hallucinations explained in simple English, AI hallucination court cases in the USA, AI hallucination cases in Canada, AI hallucination cases in Australia]
imageAlt: "AI hallucinations checklist: it sounds right, it has a source, and the source really says it"
dek: "AI hallucinations are false statements that an AI model writes as if they were true, such as an invented quote, source or rule. They happen because models are trained to produce likely text and are often rewarded for guessing. You can reduce them with better prompts and sources, but important facts still need checking."
takeaways:
  - A hallucination sounds as sure as a correct answer, so tone tells you nothing.
  - OpenAI's researchers say training and testing reward guessing over admitting doubt.
  - "The riskiest details are exact ones: names, numbers, dates, quotes, links and legal cases."
  - Asking the AI for its sources is not a check. Opening the source is.
  - Match your checking to the harm a wrong answer could do.
goal: community
emailList: weekly
emailOffer: Get the free AI starter kit
emailOfferText: Six free courses, tools to try, prompts to copy and a plan for your first week.
faq:
  - q: Which AI hallucinates the least?
    a: There is no single winner, because the result changes with the task, the test and the model version. A model that searches and shows sources is easier to check than one that answers from memory. Test two on questions from your own work where you already know the answers.
  - q: Can AI hallucinations be fixed completely?
    a: Not today. OpenAI says accuracy will never reach 100%, because some questions can't be answered. It also says models can choose not to answer when they are unsure, so there is real room to improve.
  - q: Why does ChatGPT give fake references?
    a: A reference has a very regular shape, with an author, a year, a title and a journal. A model can produce that shape easily, even when no such paper exists. Search for the exact title before you use any reference.
  - q: Is an AI hallucination the same as a lie?
    a: No. A lie needs an intention to deceive. The model has produced likely words that happen to be false. The effect on you can be the same, which is why you check it in the same way.
  - q: Does asking "are you sure?" help?
    a: Not reliably. The model may defend a wrong answer or drop a right one, because it is reacting to your question and has no new information. Give it a source to compare with, or check the fact yourself.
  - q: Who is responsible when AI gives wrong information?
    a: In the cases in this article, the people and companies who used the AI were held responsible. A Canadian tribunal made an airline pay for its chatbot's wrong answer, and a US judge fined lawyers over invented cases. Rules differ by country, so ask a lawyer about yours.
  - q: Do hallucinations happen in images and audio too?
    a: Yes. An image tool can draw a hand with six fingers or a map with towns that don't exist, and speech tools can write words nobody said. Compare the result with the original whenever details matter.
summary: "Hallucinations come from guessing, and a fluent guess looks like a fact. Give the model a source, let it say it doesn't know, and open the original before you rely on a name, number, quote or rule."
sources:
  - title: "Why language models hallucinate (OpenAI)"
    url: https://openai.com/index/why-language-models-hallucinate/
    date: "5 Sep 2025"
  - title: "Why Language Models Hallucinate, the paper (Kalai and others)"
    url: https://arxiv.org/abs/2509.04664
    date: "4 Sep 2025"
  - title: "Tracing the thoughts of a large language model (Anthropic)"
    url: https://www.anthropic.com/research/tracing-thoughts-language-model
  - title: "Mata v. Avianca, opinion and order on sanctions (US District Court, SDNY)"
    url: https://ctd.uscourts.gov/sites/default/files/Mata-v.-Avianca.pdf
    date: "22 Jun 2023"
  - title: "Air Canada chatbot ruling (CBS News)"
    url: https://www.cbsnews.com/news/aircanada-chatbot-discount-customer
    date: "19 Feb 2024"
  - title: "AI Hallucination Cases database (Damien Charlotin)"
    url: https://www.damiencharlotin.com/hallucinations/
    date: "Updated 23 Dec 2026"
  - title: "News Integrity in AI Assistants, press release (EBU)"
    url: https://www.ebu.ch/news/2025/10/ai-s-systemic-distortion-of-news-is-consistent-across-languages-and-territories-international-study-by-public-service-broadcaste
    date: "Oct 2025"
  - title: "Reduce hallucinations (Claude Platform Docs)"
    url: https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations
published: 2026-12-25
status: published
---

An AI gives you a perfect quote, with a name, a year and a page number. You search for it and find nothing. The person never said it, and the book may not exist.

These are AI hallucinations, and every chatbot has them. This guide explains why they happen, what they have cost real people, and a routine for catching them that takes a few minutes.

## What are AI hallucinations?

AI hallucinations are false or invented statements that an AI presents as fact. OpenAI's definition is ["plausible but false statements generated by language models"](https://openai.com/index/why-language-models-hallucinate/). The important word is plausible, because an answer that looks silly rarely fools anyone.

They come in a few common types:

| Type | What it looks like | Where it hurts |
| --- | --- | --- |
| Invented source | A paper, court case or link that doesn't exist | Study, law, journalism |
| Wrong detail | The right person with the wrong date or number | Reports, finance |
| False quote | Words nobody said, in quotation marks | News, marketing |
| Unfaithful summary | A point your document never made | Contracts, meeting notes |
| Made-up feature or rule | A menu, setting or policy that isn't there | Support, how-to questions |

A plain error is slightly different. If a model gives last year's price, it may be repeating something that used to be true. The check is the same, so you don't need to settle which one it was.

## Why do AI models hallucinate?

They are built to continue text in a likely way, and they are usually tested in a way that rewards a guess more than an honest "I don't know". A model has no built-in list of facts to look at before it writes.

A [2025 paper led by OpenAI researchers](https://arxiv.org/abs/2509.04664) explains it in two parts.

**First, some facts have no pattern.** Spelling follows rules, so models get very good at it. A stranger's birthday follows no rule. If it appeared once in the training text, or never, the model can only produce something birthday-shaped.

**Second, tests reward guessing.** Think of an exam where a blank answer scores zero and a wrong answer also scores zero. A sensible student guesses every time. Most AI tests are marked this way, so models learn the same habit.

### What does the scoring problem look like in numbers?

Here is a small example. Imagine a model that is only 30% sure of an answer:

| Marking rule | Average score for guessing | Score for "I don't know" | Better choice |
| --- | --- | --- | --- |
| Right 1, wrong 0 | 0.3 | 0 | Guess |
| Right 1, wrong minus 1 | -0.4 | 0 | Say so |

Under the first rule, honesty loses every time. OpenAI's own figures show the effect. On a test of short factual questions, its older o4-mini model was right 24% of the time and wrong 75%. The newer gpt-5-thinking-mini was right 22% of the time and wrong only 26%, because it [declined to answer 52% of the questions](https://openai.com/index/why-language-models-hallucinate/).

On a table of correct answers, the older model looks better. You would still rather work with the second one.

### Why does it sound so sure?

Because fluency and knowledge are separate things in a model. Anthropic studied the inside of one of its Claude models and found that declining to answer was [the default behaviour](https://www.anthropic.com/research/tracing-thoughts-language-model). When the model recognises a well-known name, a "known entities" signal switches that default off so it can answer.

That gives a useful picture of what can go wrong. A name can feel familiar while the facts about it are missing. The signal says "go", and the model writes something that fits.

## What are real examples of AI hallucinations?

The clearest examples come from courts, companies and newsrooms, where somebody checked the sources and wrote down what they found. These four show different ways to be caught out.

| Case | What went wrong | Result |
| --- | --- | --- |
| Mata v. Avianca, New York, 2023 | Lawyers filed court opinions that ChatGPT had invented | $5,000 penalty |
| Air Canada, British Columbia, 2024 | The website chatbot described a refund rule that didn't exist | About 812 Canadian dollars to the passenger |
| Deloitte report, Australia, 2025 | A government report had a false court quote and references to papers that don't exist | More than 97,000 Australian dollars refunded |
| News answers, 18 countries, 2025 | Journalists checked over 3,000 AI answers | 45% had at least one significant issue |

**The lawyers.** One of them asked ChatGPT for cases, received invented ones and filed them. In [his order](https://ctd.uscourts.gov/sites/default/files/Mata-v.-Avianca.pdf), the judge said there is "nothing inherently improper" about using a reliable AI tool, but lawyers must make sure their filings are accurate. The penalty came after they kept standing by the fake opinions when the court questioned them.

**The airline.** A passenger was told he could claim a bereavement discount after travelling. The real policy said to ask before. Air Canada argued that the chatbot was "a separate legal entity", and [the tribunal rejected that](https://www.cbsnews.com/news/aircanada-chatbot-discount-customer). Whatever caused the wrong answer, the company had to stand behind it.

**The consultants.** Deloitte confirmed that ["some footnotes and references were incorrect"](https://www.cfodive.com/news/deloitte-refunds-60k-report-ai-errors-australian-government-accounting/803321/) and returned part of the fee. News reports describe the mistakes as apparent AI errors.

**The news study.** The European Broadcasting Union and the BBC tested ChatGPT, Copilot, Gemini and Perplexity. The most common serious problem was [sourcing, in 31% of answers](https://www.ebu.ch/news/2025/10/ai-s-systemic-distortion-of-news-is-consistent-across-languages-and-territories-international-study-by-public-service-broadcaste). Products have changed since then, so read it as a reason to check and not as today's score.

This is still happening. A public database of [court decisions involving AI-invented material](https://www.damiencharlotin.com/hallucinations/) listed 2,479 cases on December 23, 2026. The largest numbers were from the USA (1,647), Canada (270), Australia (125) and the UK (93).

## How do you check an AI answer?

Mark every exact detail, open the original source for the ones that matter, and delete what you can't confirm. For a one-page answer, allow about ten minutes.

### The five-step checking routine

1. **Mark the claims.** Highlight each name, number, date, quote, link and rule. Leave opinions and general advice alone.
2. **Sort by harm.** What happens if this one is wrong? Check the costly ones first.
3. **Open the original.** Go to the law, the company's page, the paper or the data. Another article repeating the claim doesn't count.
4. **Match it.** Find the exact sentence. Does it say the same thing, about the same year and place?
5. **Keep, fix or delete.** If you can't confirm a claim in a few minutes, remove it or say openly that it isn't confirmed.

### What does that look like on a real answer?

I wrote this sample answer with mistakes in it on purpose, so you can see the routine at work:

> "In 2023, a Canadian court fined Air Canada $5,000 because its chatbot promised free flights."

| Claim | What the source says | Action |
| --- | --- | --- |
| 2023 | Reported in February 2024 | Fix |
| A Canadian court | The Civil Resolution Tribunal | Fix |
| Fined $5,000 | Ordered to pay about 812 Canadian dollars in damages and fees | Fix |
| Air Canada, its chatbot | Correct | Keep |
| Promised free flights | It said a discount could be claimed after travel | Fix |

Four of the five details are wrong, and the sentence still sounds right. The company and the chatbot are real, and $5,000 belongs to the lawyers' case. Mixing true pieces like this is one of the hardest patterns to notice.

### How much checking is enough?

| If a wrong answer would... | Example | Do this |
| --- | --- | --- |
| Cost you nothing | Ideas for a party | Read it and move on |
| Embarrass you | A blog post or a slide | All five steps for numbers, names and quotes |
| Cost money | A price, a contract summary | All five steps, plus a second person |
| Hurt someone or break a law | Medical, legal, tax, safety | Ask a qualified person. Use AI only to prepare your questions |

## How can you reduce AI hallucinations?

Give the model the facts, allow it to say it doesn't know, and ask for quotes you can check. Anthropic recommends all three in its [guide for developers](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations), and adds that they lower the risk without removing it.

Copy this prompt when accuracy matters:

> Answer using only the text I paste below. For each fact, copy the sentence that supports it. If the text doesn't answer part of my question, write "not in the text". Don't fill gaps with general knowledge. At the end, list the three claims I should check first and say why.

Five habits that help just as much:

- **Turn on web search** for anything recent, and click the links.
- **Ask narrow questions.** "What does section 4 say about notice periods?" is safer than "Tell me about this contract."
- **Avoid leading questions.** "Why did X win the award?" invites a story, even if X never won it.
- **Ask twice, in two new chats.** Different answers are a warning. Matching answers don't prove anything, though.
- **Use a calculator or code for sums.** Ask the AI to write the formula, then run it.

### Does connecting AI to documents solve it?

It helps a lot, and it isn't a cure. The method is called [retrieval-augmented generation (RAG)](/blog/learn/what-is-rag-in-ai): the system searches your files and gives the model the passages it found. The model can still misread them. Researchers who tested leading legal AI tools of this kind in 2024 found that they [hallucinated 17% to 33% of the time](https://arxiv.org/abs/2405.20362).

If you run a business, take a lesson from Air Canada. Let [a chatbot](/blog/business/ai-chatbot-for-small-business) answer only from approved pages, link to the page in every answer, and pass money questions to a person. The same care applies when you pick [which tasks to give AI first](/blog/business/ai-for-small-business).

## Can a hallucination become an action?

Yes, when the AI can do things as well as write. [An AI agent](/blog/learn/what-is-an-ai-agent) that imagines a refund rule might also pay the refund. This is why a draft you approve is a better start than automatic sending, and why the [n8n email assistant](/blog/tutorials/n8n-ai-email-assistant) tells the model to write [CHECK] when it doesn't know something.

## When is it fine not to worry?

When you are asking for ideas, names, drafts, examples or a different way to say something. There is no fact to get wrong, and a strange suggestion may be the useful one. Guessing is what makes these tools good at creative work.

It is also fine when you know the subject well and will notice a mistake. The danger is greatest where you know least, since that is where you ask for the most help. Different apps show sources in different ways, so if you check facts often, see how [ChatGPT, Claude, Gemini and Perplexity compare](/blog/tools/chatgpt-vs-claude-vs-gemini-vs-perplexity) before you choose one.
