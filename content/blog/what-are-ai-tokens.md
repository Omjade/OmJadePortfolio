---
title: "What are AI tokens? Words, limits and cost explained"
seoTitle: "What Are AI Tokens? Limits and Cost Explained"
description: "What are AI tokens? See how text is cut into tokens, what a context window is and how pricing works, with real token counts and a cost sum you can copy."
category: learn-ai
hub: ai-tools
primaryKeyword: what are ai tokens
secondaryKeywords: [ai tokens explained, what is a token in ai, what is a context window, context window meaning, tokens to words, how many words is 1000 tokens, how many words is 1 million tokens, llm tokens, chatgpt tokens, claude tokens, gemini tokens, tokenizer, tokenization in ai, input tokens vs output tokens, cached tokens, reasoning tokens, ai token cost, token pricing, how to calculate token cost, ai token limit, chatgpt context window, why does ai forget earlier messages, how to reduce token usage, ai tokens vs crypto tokens, tokens in different languages]
geoKeywords: [what are AI tokens in simple English, AI token cost for Hindi text, AI token cost for Arabic text, AI token cost in US dollars]
imageAlt: "What are AI tokens: the question itself cut into six pieces, with the word tokens split in two"
dek: "AI tokens are the small pieces of text that an AI model reads and writes. A token can be a whole word, part of a word or a punctuation mark. In English, 100 tokens is about 75 words. Tokens decide how much a model can handle at once and how much you pay."
takeaways:
  - A token is a piece of text, often a short word or part of a longer one.
  - "The context window is the most text a model can work with at one time, counted in tokens and including its own reply."
  - Companies charge separately for tokens you send and tokens the model writes. Written tokens cost about five times more on the main models checked here.
  - The same price per token can still give a different bill, because each company cuts text up in its own way.
goal: community
emailList: weekly
emailOffer: Get the free AI starter kit
emailOfferText: Six free courses, tools to try, prompts to copy and a plan for your first week.
faq:
  - q: How many words is 1,000 tokens?
    a: About 750 English words, using OpenAI's rule of thumb. Google gives a range of 600 to 800 words. Text in other languages, code and long numbers can give very different results, so count your own text when the answer matters.
  - q: How many words is 1 million tokens?
    a: It depends on the model. Anthropic says 1 million tokens is roughly 555,000 words on its current Claude models and about 750,000 words on its older ones. That is several long novels in either case.
  - q: Do I pay for tokens if I use the ChatGPT or Claude app?
    a: Not one by one. You pay a fixed plan price or use the free version, and your use is held inside limits. Per-token billing is for the API, which is how apps and automations connect to a model.
  - q: Why can't AI count the letters in a word?
    a: The model receives tokens, and a token can hold several letters. It never sees the word spelled out letter by letter unless you spell it. Ask it to write the letters on separate lines first, or let it run a small piece of code.
  - q: Do images and audio use tokens too?
    a: Yes. Google's documentation says a small image counts as 258 tokens in Gemini, and audio counts as 32 tokens per second. Larger images are cut into tiles, and each tile is counted.
  - q: What happens when I reach the token limit?
    a: In an API, a request that is too long gets an error. Chat apps often drop or summarise the oldest messages so you can continue. That is why a long chat can lose a detail you gave at the start.
  - q: Are more tokens always better?
    a: No. A bigger context window lets you give the model more, but accuracy can fall as it fills up. A short request with the right pages usually beats a long one with everything you have.
summary: "Tokens are the pieces a model reads, writes and bills for. Estimate 100 tokens for every 75 English words, watch what the model writes back, and count a sample of your real text before you plan a budget."
sources:
  - title: "What are tokens and how to count them? (OpenAI Help Center)"
    url: https://help.openai.com/en/articles/4936856-what-are-tokens-and-how-to-count-them
  - title: "Pricing (Claude Platform Docs)"
    url: https://platform.claude.com/docs/en/about-claude/pricing
  - title: "Models overview, with context windows (Claude Platform Docs)"
    url: https://platform.claude.com/docs/en/models/overview
  - title: "Pricing (OpenAI API)"
    url: https://developers.openai.com/api/docs/pricing
  - title: "Gemini API pricing (Google)"
    url: https://aistudio.google.com/docs/pricing
  - title: "Understand and count tokens (Google, Gemini API)"
    url: https://aistudio.google.com/docs/tokens
  - title: "Language Model Tokenizers Introduce Unfairness Between Languages"
    url: https://arxiv.org/abs/2305.15425
    date: "2023"
  - title: "Lost in the Middle: How Language Models Use Long Contexts"
    url: https://arxiv.org/abs/2307.03172
    date: "2023"
published: 2026-12-25
status: published
---

If you have seen a message like "context limit reached", or a price such as "$2 per million tokens", you have met AI tokens. So what are AI tokens, and why does everything in AI seem to be measured in them?

One quick note first. "AI tokens" is also a name for cryptocurrencies linked to AI projects. This guide is about the other kind, the pieces of text inside ChatGPT, Claude and Gemini, and has nothing to do with investing.

## What is a token in AI?

A token is a small piece of text that a model treats as one unit. Common short words are usually one token. Longer or rarer words are cut into parts, and punctuation gets its own tokens.

Think of building bricks. You see a finished wall, which is the sentence. The model sees the bricks. The tool that does the cutting is called a **tokenizer**, and every model family has its own.

Here are some real cuts, made with `tiktoken`, OpenAI's open-source tokenizer (run on version 0.14.0 with the `o200k_base` encoding, December 2026):

| Text | Pieces | Tokens |
| --- | --- | --- |
| The cat sat on the mat. | The / cat / sat / on / the / mat / . | 7 |
| unbelievable | un / bel / ievable | 3 |
| strawberry | st / raw / berry | 3 |
| 1234567 | 123 / 456 / 7 | 3 |
| 2026-12-24 | 202 / 6 / - / 12 / - / 24 | 6 |

Look at "strawberry". The model gets three pieces, and none of them is a single letter. This is a big part of why a model that can write an essay may trip over "how many r's are in strawberry?"

## How do you convert tokens to words?

For English, use 100 tokens for about 75 words. That is [OpenAI's rule of thumb](https://help.openai.com/en/articles/4936856-what-are-tokens-and-how-to-count-them), along with about four characters per token. It is an estimate for planning, and your text may differ.

| English text | Rough tokens |
| --- | --- |
| A short email, 150 words | 200 |
| A blog post, 1,500 words | 2,000 |
| A long report, 10,000 words | 13,300 |
| A book, 75,000 words | 100,000 |

The rule changes with the company. Google says 100 Gemini tokens are about 60 to 80 English words. Anthropic says its newer Claude models use a tokenizer that makes [about 30% more tokens](https://platform.claude.com/docs/en/about-claude/pricing) from the same text than its earlier ones. Keep that in mind for the cost section below.

### Do other languages use more tokens?

Often, yes. A 2023 study found that the same text can need [up to 15 times more tokens](https://arxiv.org/abs/2305.15425) in one language than in another.

Newer tokenizers have narrowed the gap. This is one sentence, "Please send me the invoice before Friday", counted in six languages with an older OpenAI encoding and a newer one:

| Language | Older encoding (cl100k) | Newer encoding (o200k) |
| --- | --- | --- |
| English | 8 | 8 |
| German | 12 | 9 |
| Spanish | 13 | 12 |
| Japanese | 18 | 12 |
| Arabic | 29 | 13 |
| Hindi | 41 | 13 |

One sentence is a demonstration, not a study. Still, it shows why anyone building for Hindi or Arabic readers should count tokens on their own text and choose the model after that.

## What is a context window?

A context window is the most text a model can work with at one time, counted in tokens. It holds your instructions, the whole chat so far, any files you added and the reply the model is writing.

Picture a desk. Everything the model can use has to fit on the desk. When it is full, something must be taken off or summarised before anything new goes on.

Sizes as of December 2026, from the companies' own pages:

| Where | Context window |
| --- | --- |
| Claude Opus 5.6, Sonnet 5.6 and Haiku 5.5, API | 1 million tokens |
| GPT-6.2 Sol, API | 1.05 million tokens |
| Gemini 4, API | 1,048,576 tokens |
| ChatGPT Free, Instant | 27,000 tokens |
| ChatGPT Plus, Instant | 54,000 tokens |
| ChatGPT Plus, reasoning | 256,000 tokens |

Notice the gap between the API and the app. An article may say a model has "a million tokens", while the plan you use in the [ChatGPT app](https://chatgpt.com/pricing/) gives you far less.

### Why does AI forget what I said earlier?

There are two common reasons. The chat grew past the window, so the app dropped or shortened the oldest messages. Or your detail is still there, but buried.

The second reason surprises people. Researchers testing long inputs found that models did best when the important fact was at the start or the end, and [worse when it sat in the middle](https://arxiv.org/abs/2307.03172). That paper is from 2023 and models have improved, but Anthropic's current documentation still warns that accuracy and recall go down as the token count grows.

The fix is simple. Start a new chat for a new topic, and repeat the key facts when you do.

## How does AI token pricing work?

You pay one price for the tokens you send and a higher price for the tokens the model writes. Prices are given per million tokens. This applies to the **API**, the connection that apps and automations use. Chat subscriptions have a fixed price instead.

There are four kinds of tokens to know:

- **Input tokens:** everything you send, including instructions, files and earlier messages.
- **Output tokens:** everything the model writes.
- **Reasoning tokens:** the model's private working before it answers. You may not see them, but OpenAI, Anthropic and Google bill them as output.
- **Cached tokens:** repeated input that the company has stored for a short time, sold at a large discount.

Standard API prices per million tokens, as of December 2026:

| Model | Input | Cached input | Output |
| --- | --- | --- | --- |
| Claude Sonnet 5.6 | $2.00 | $0.10 | $10.00 |
| GPT-6.2 Sol | $2.00 | $0.10 | $10.00 |
| Gemini Helium | $1.50 | See price page | $7.50 |
| Claude Haiku 5.5, prompts up to 100,000 tokens | $0.10 | $0.01 | $0.50 |

These come from the [Claude](https://platform.claude.com/docs/en/about-claude/pricing), [OpenAI](https://developers.openai.com/api/docs/pricing) and [Gemini](https://aistudio.google.com/docs/pricing) price pages. Storing text in a cache can carry its own fee, and very long requests can cost more, so check the page before you commit.

## How do you calculate the cost of an AI task?

Multiply the input tokens by the input price, do the same for the output, and add the two. The formula is:

```
cost = (input tokens x input price + output tokens x output price) / 1,000,000
```

Here is an example with made-up volumes. You want a 500-word summary of a 10,000-word report, and you will do this 1,000 times a month. Words are converted to tokens with each company's own rule of thumb, using the middle of Google's range.

| Model | Input tokens | Output tokens | One summary | 1,000 summaries |
| --- | --- | --- | --- | --- |
| Claude Sonnet 5.6 | 18,000 | 900 | $0.045 | $45 |
| GPT-6.2 Sol | 13,300 | 670 | $0.033 | $33 |
| Gemini Helium | 14,300 | 710 | $0.027 | $27 |
| Claude Haiku 5.5 | 18,000 | 900 | $0.002 | $2.25 |

Claude Sonnet and GPT-6.2 Sol have the same price per token, and yet the estimates differ by about a third. The reason is the tokenizer. **Compare the cost of a finished task, never the price per token alone.**

Reasoning tokens are missing from this table because they vary with every request. They can add a lot. The only honest way to know is to run 20 of your real tasks and read the usage page.

### Why do long chats cost so much?

Because the model reads the whole conversation again each time you send a message. Say each of your questions is 200 tokens and each answer is 400. After ten turns you have typed 2,000 tokens, but the model has read 29,000 in total.

Agents have the same problem in a stronger form, since they read tool results at every step. If you are planning one, this guide to [what an AI agent costs](/labs/guides/ai-agent-cost) covers the rest of the bill.

## How can you use fewer tokens?

Send less, ask for less back and reuse what stays the same. In the order I would try them:

1. **Set a length.** "Answer in 100 words" cuts the expensive side of the bill.
2. **Start fresh.** A new chat for each topic stops you paying for old messages.
3. **Send the right pages.** Two relevant pages beat a whole PDF.
4. **Use a small model for easy work.** Sorting, tagging and short replies rarely need the strongest model.
5. **Put fixed text first.** Caching works on repeated beginnings, so keep your instructions at the top and the changing part at the end.
6. **Batch what can wait.** Anthropic and OpenAI both charge about half for batch jobs that don't need an instant answer.

If you run a workflow such as this [AI email assistant in n8n](/blog/tutorials/n8n-ai-email-assistant), the first and fourth ideas are the easiest wins.

### How do you count tokens exactly?

Use the company's own counter, since each model cuts text differently. For OpenAI encodings, this runs on your computer and needs no key. Install it from the terminal with `pip install tiktoken`, then run this in Python:

```
import tiktoken
enc = tiktoken.get_encoding("o200k_base")
print(len(enc.encode("Please send me the invoice before Friday.")))
```

It prints 8 (run on Python 3.14.7 with tiktoken 0.14.0, December 2026). Claude and Gemini offer token counting through their own APIs.

## When can you ignore tokens?

If you only chat in an app on a normal plan, you can forget about token prices. The one habit worth keeping is starting a new chat when the subject changes. Your choice of app matters more, and this comparison of [ChatGPT, Claude, Gemini and Perplexity](/blog/tools/chatgpt-vs-claude-vs-gemini-vs-perplexity) will help with that.

Tokens start to matter when you connect a model to your own tools, work with very long files or serve many people. At that point, take ten real examples, count them and do the sum above before you build. If you'd like company while you learn this, that is what the [Modern AI Society community](/community) is for.
