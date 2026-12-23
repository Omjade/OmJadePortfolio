import { moreCountries } from "./labs-countries";
import { moreIndustries } from "./labs-industries";
import { moreStarts } from "./labs-starts";

// Jade AI Labs content: services, industries, countries and cost guides.
// AI agents and Healthcare copy comes from the designs; the rest follows the same templates.
// No prices, client names or results here until Om supplies real ones.
type QA = { q: string; a: string };
type Card = { t: string; d: string };
type Base = { slug: string; name: string; seoTitle: string; description: string; keyword: string };

export type Service = Base & {
  h1: [string, string]; // plain part, highlighted part
  intro: string;
  rightFor: string;
  pains: { pain: string; out: string; em: string }[];
  kindsTitle: string;
  kinds: Card[];
  stack: string;
  faqTitle: string;
  faq: QA[];
  cta: string;
  ctaText: string;
  related: string[];
  chat: { title: string; lines: [string, string, string, string] };
};

export const services: Service[] = [
  {
    slug: "custom-ai-solutions", name: "Custom AI Solutions", keyword: "Custom AI solutions",
    seoTitle: "Custom AI Solutions, Built End to End | Jade AI Labs",
    description: "Custom AI solutions built around your use case, not a fixed menu. Jade AI Labs plans, designs, builds, connects, launches and supports the whole system.",
    h1: ["Custom AI solutions, built around ", "your use case."],
    intro: "A custom AI solution is a system designed for one business and the way it works. You bring the problem. We work out what is needed, then plan, design, build, connect, launch and support it end to end. If the job also needs an app, a dashboard or a database, we build that too.",
    rightFor: "teams with a specific need that no ready-made tool or service list covers.",
    pains: [
      { pain: "Nothing on the market fits how we work.", out: "We build ", em: "around your process." },
      { pain: "We'd need three suppliers to finish this.", out: "One team takes it ", em: "from idea to launch." },
      { pain: "We know the problem, not the solution.", out: "We map it and ", em: "tell you what to build." },
    ],
    kindsTitle: "Everything it takes, end to end.",
    kinds: [
      { t: "Use case and plan", d: "We study the work, agree the goal and write down exactly what will be built." },
      { t: "Design", d: "Screens, conversations and rules, shown to you before we build." },
      { t: "AI and software", d: "Agents, models, web apps, dashboards and internal tools, as the job needs." },
      { t: "Data and integrations", d: "Your documents, databases and existing tools connected in one flow." },
      { t: "Launch and training", d: "Tested on your real cases, put live and explained to your team." },
      { t: "Support", d: "Monitoring, fixes and new features as your needs change." },
    ],
    stack: "Claude · OpenAI · Gemini · open models · Python · TypeScript · Next.js · Postgres · n8n · LangGraph · any tool with an API",
    faqTitle: "Custom solutions, answered",
    faq: [
      { q: "Can you build something that isn't on your services list?", a: "Yes. The list shows common starting points, not limits. Describe what you need, and we'll tell you if we can build it, how it would work and what it takes." },
      { q: "What kind of request can we bring?", a: "Any business problem where software or AI could help: an internal tool, a customer product, a document process, a data dashboard, a smart search or something new. If it isn't a good fit, we say so." },
      { q: "Do we need to know which technology to use?", a: "No. Tell us the problem and what a good result looks like. Choosing the tools is our job, and we explain the choice in plain words." },
      { q: "Do you handle the whole project?", a: "Yes: planning, design, development, integrations, testing, launch, training and support. You can also bring us in for one part and keep the rest with your team." },
      { q: "How is a custom project priced?", a: "By scope. The audit is free, and you get a fixed quote with the features, the steps and the timeline written down before any work starts." },
      { q: "Who owns what you build?", a: "You do: the code, the prompts and the data." },
    ],
    cta: "What do you need built?", ctaText: "Describe it in your own words. We'll work out the use case with you and send a written plan.",
    related: ["ai-development", "ai-agents", "ai-automation"],
    chat: { title: "Custom request · example", lines: ["We need to check 200 supplier contracts.", "What are you looking for in each one?", "Renewal dates and price changes.", "I'll build a reader and a dashboard for that."] },
  },
  {
    slug: "ai-agents", name: "AI Agents", keyword: "AI agent development company",
    seoTitle: "AI Agent Development Company | Jade AI Labs",
    description: "Jade AI Labs builds custom AI agents that answer, book, follow up and update your tools. See the types, the six-week process and what affects the cost.",
    h1: ["AI agents that answer, book and follow up, ", "24/7."],
    intro: "An AI agent is software that reads a request, decides the next step, uses your tools and finishes the task. We build agents for calls, chat, sales and internal knowledge. Most go live in 3 to 6 weeks after a 2-week prototype.",
    rightFor: "teams handling 50+ customer messages or calls a day.",
    pains: [
      { pain: "Calls go to voicemail after hours.", out: "A voice agent ", em: "answers and books." },
      { pain: "Leads go cold before sales calls back.", out: "A sales agent ", em: "replies and qualifies." },
      { pain: "Staff ask the same five questions daily.", out: "A knowledge assistant ", em: "answers from your docs." },
    ],
    kindsTitle: "Six kinds of agent we build.",
    kinds: [
      { t: "Custom AI agents", d: "Built around one job in your business, from start to finish." },
      { t: "Voice agents", d: "Answer calls, book, reschedule and route, in a natural voice." },
      { t: "AI chatbots", d: "Website, WhatsApp and Instagram chat that actually resolves things." },
      { t: "AI sales agents", d: "Reply, qualify and book meetings before a lead goes cold." },
      { t: "Knowledge assistant", d: "Answers from your documents, with the source linked." },
      { t: "Multi-agent systems", d: "Several agents that hand work to each other, with checks between." },
    ],
    stack: "OpenAI · Claude · Gemini · LangGraph · Vapi · Retell · WhatsApp API · HubSpot · GoHighLevel · Google Calendar",
    faqTitle: "AI agents, answered",
    faq: [
      { q: "What is the difference between an AI agent and a chatbot?", a: "A chatbot answers questions. An AI agent also takes action: it checks your calendar, updates the CRM, sends the confirmation and knows when to hand over to a person." },
      { q: "How much does an AI agent cost?", a: "It depends on how many tools it connects to and how much it does on its own. One channel and one job costs least. You get a fixed quote after the free audit." },
      { q: "Can it work in more than one language?", a: "Yes. Most of the models we use handle major languages well, and we test the ones your customers actually use." },
      { q: "Will customers know they're talking to AI?", a: "We recommend saying so up front. It builds trust, and the agent can hand over to a person whenever someone asks." },
      { q: "What if it gives a wrong answer?", a: "The agent only answers from information you approve, and risky actions need a person's sign-off. We review real conversations every month and fix gaps." },
      { q: "Who owns the agent?", a: "You do: the code, the prompts and the data." },
    ],
    cta: "Which task would you hand to an agent first?", ctaText: "Tell us, and we'll show you how it would work in a 30-minute call.",
    related: ["voice-agents", "ai-automation", "ai-consulting"],
    chat: { title: "Voice agent · call demo", lines: ["Hi, I need to move my appointment to Friday.", "Sure. Friday has 10:00 or 4:30. Which is better?", "4:30, please.", "Done. You'll get a text confirmation now."] },
  },
  {
    slug: "voice-agents", name: "AI Voice Agents", keyword: "AI voice agent for business",
    seoTitle: "AI Voice Agent for Business | Jade AI Labs",
    description: "An AI voice agent answers your business calls, books appointments, takes messages and passes urgent calls to your team. See how it works and what we build.",
    h1: ["An AI voice agent that picks up ", "every call."],
    intro: "An AI voice agent is a phone assistant that listens, answers in a natural voice and completes the task: booking, rescheduling, taking a message or routing the call. We set it up on your number, connect it to your calendar and test it on your real call types.",
    rightFor: "clinics, trades, property teams and any business that misses calls.",
    pains: [
      { pain: "We miss calls when everyone is busy.", out: "The agent ", em: "picks up straight away." },
      { pain: "Evening and weekend callers hang up.", out: "It answers ", em: "day and night." },
      { pain: "Reception repeats the same answers all day.", out: "It handles ", em: "the routine questions." },
    ],
    kindsTitle: "Six calls it can take off your desk.",
    kinds: [
      { t: "AI receptionist", d: "Greets callers, answers common questions and routes the rest." },
      { t: "Appointment booking", d: "Offers real open slots, then books, moves or cancels." },
      { t: "After-hours line", d: "Covers nights, weekends and holidays without a rota." },
      { t: "Lead qualification", d: "Asks your questions and sends good leads to sales." },
      { t: "Reminder calls", d: "Confirms appointments and offers a new time if needed." },
      { t: "Message taking", d: "Sends your team a clear written summary after each call." },
    ],
    stack: "Vapi · Retell · Twilio · ElevenLabs · OpenAI · Claude · Google Calendar · Calendly · HubSpot · GoHighLevel",
    faqTitle: "Voice agents, answered",
    faq: [
      { q: "Does an AI voice agent sound robotic?", a: "Current voices sound natural and can be interrupted like a person. You choose the voice and hear it on test calls before it goes live." },
      { q: "Can I keep my phone number?", a: "In most cases, yes. Calls can be forwarded to the agent all the time, only after hours, or only when nobody picks up." },
      { q: "What happens with an urgent or angry caller?", a: "The agent follows rules you set. It transfers the call to a person, or takes the details and alerts your team straight away." },
      { q: "Are calls recorded?", a: "Only if you want that and local law allows it. We set up the notice callers must hear and agree how long recordings are kept." },
      { q: "How much does a voice agent cost?", a: "There is a setup project plus running costs that grow with call minutes. The free audit uses your call volume to give you a fixed quote." },
    ],
    cta: "How many calls did you miss last week?", ctaText: "Bring your call log. We'll show you which calls an agent could have handled.",
    related: ["ai-agents", "ai-automation", "healthcare"],
    chat: { title: "Voice agent · after-hours demo", lines: ["Are you open tomorrow?", "Yes, from 9:00. Would you like to book a time?", "Something before noon.", "I have 9:30 or 11:00. Which works for you?"] },
  },
  {
    slug: "ai-automation", name: "AI Automation", keyword: "AI workflow automation services",
    seoTitle: "AI Workflow Automation Services | Jade AI Labs",
    description: "AI workflow automation services from Jade AI Labs: connect your apps, remove copy and paste work, and let AI read, sort and draft. Built on n8n, Make or Zapier.",
    h1: ["AI automation that clears the ", "copy and paste."],
    intro: "AI automation connects the tools you already use so work moves between them on its own. AI handles the steps that need reading or judgement, like sorting an email, pulling numbers from an invoice or drafting a reply. We build it, test it and show your team how it runs.",
    rightFor: "teams that move the same information between apps every day.",
    pains: [
      { pain: "We type the same data into three systems.", out: "One entry ", em: "updates all of them." },
      { pain: "Invoices sit in an inbox for days.", out: "AI reads, matches ", em: "and files them." },
      { pain: "Monthly reports eat a whole day.", out: "The report ", em: "builds itself." },
    ],
    kindsTitle: "Six kinds of work we automate.",
    kinds: [
      { t: "Lead follow-up", d: "New enquiry in, reply drafted, CRM updated, call booked." },
      { t: "Document processing", d: "Invoices, forms and contracts read and filed for you." },
      { t: "Inbox sorting", d: "Emails labelled, routed and answered with a draft." },
      { t: "Reporting", d: "Numbers pulled from your tools into one regular report." },
      { t: "Customer onboarding", d: "Welcome messages, forms and tasks started in order." },
      { t: "Data clean-up", d: "Duplicates merged and missing fields filled in." },
    ],
    stack: "n8n · Make · Zapier · Google Sheets · Gmail · HubSpot · Airtable · Notion · Slack · Shopify · Claude · OpenAI",
    faqTitle: "AI automation, answered",
    faq: [
      { q: "What is AI workflow automation?", a: "It is software that moves work between your apps and uses AI for the steps that need reading, sorting or writing. Simple rules do the rest." },
      { q: "n8n, Make or Zapier: which one should we use?", a: "Zapier is the easiest to start with, Make suits visual multi-step flows, and n8n gives the most control and can run on your own server. We recommend one after seeing your process." },
      { q: "What should we automate first?", a: "Pick a task that happens often, follows clear steps and is easy to check. The free audit finds the one that should pay back fastest." },
      { q: "What happens when a workflow fails?", a: "You get an alert with the reason, and the item waits instead of disappearing. We build in retries and a clear log." },
      { q: "Do we need to replace our software?", a: "Usually not. If a tool has an API, exports or email notifications, it can normally be connected." },
    ],
    cta: "Which task do you repeat every single day?", ctaText: "Show us the steps. We'll map how it could run without you.",
    related: ["ai-agents", "ai-consulting", "ecommerce"],
    chat: { title: "Automation · example run", lines: ["New invoice received by email.", "Read the total, the date and the supplier.", "Does it match a purchase order?", "Yes. Filed, and ready for your approval."] },
  },
  {
    slug: "ai-consulting", name: "AI Consulting", keyword: "AI consulting services",
    seoTitle: "AI Consulting Services | Jade AI Labs",
    description: "AI consulting services that end in a plan you can use: where AI fits in your business, what to do first, what it needs and which risks to manage. Start free.",
    h1: ["AI consulting that ends in a ", "working plan."],
    intro: "AI consulting helps you decide where AI is worth using before you spend money on it. We look at how your team works, rank the opportunities by value and effort, and give you a written plan with tools, risks and next steps. You can build it with us or without us.",
    rightFor: "owners and managers who want a clear first step, not a long report.",
    pains: [
      { pain: "Everyone talks about AI. We don't know where to start.", out: "You get ", em: "a ranked shortlist." },
      { pain: "We bought tools nobody uses.", out: "We fit AI into ", em: "the way you work." },
      { pain: "We worry about data and mistakes.", out: "You get ", em: "simple rules and checks." },
    ],
    kindsTitle: "Six ways we can help you decide.",
    kinds: [
      { t: "AI audit", d: "A review of your processes, with the best opportunities ranked." },
      { t: "AI roadmap", d: "What to do this month, this quarter and later." },
      { t: "Tool selection", d: "A fair comparison for your needs, budget and data rules." },
      { t: "AI policy", d: "A short, plain guide to what your team may and may not do." },
      { t: "Team training", d: "Hands-on sessions using your own tasks, not generic examples." },
      { t: "Second opinion", d: "An independent look at a quote or a project that is stuck." },
    ],
    stack: "Claude · ChatGPT · Gemini · Microsoft Copilot · n8n · Make · Zapier · Notion · Google Workspace · Microsoft 365",
    faqTitle: "AI consulting, answered",
    faq: [
      { q: "What does an AI consultant do?", a: "They study how your business works, find where AI saves time or money, and turn that into a plan with tools, costs and risks. At Jade AI Labs the people who advise also build." },
      { q: "Is the first audit really free?", a: "Yes. It is a 30-minute call followed by a written plan. You can use it whether you hire us or not." },
      { q: "Do we need clean data first?", a: "Not always. Many useful automations work with the emails, sheets and documents you already have. We say so when data needs work first." },
      { q: "Do you sell a particular tool?", a: "No. We recommend what fits your process, budget and data rules, and we explain the trade-offs." },
      { q: "Can you train our team?", a: "Yes. Training uses your real tasks, so people leave with something they can use the same day." },
    ],
    cta: "Where would AI help your business first?", ctaText: "Get a clear answer in 30 minutes and a written plan after.",
    related: ["ai-automation", "ai-development", "ai-agents"],
    chat: { title: "AI audit · example", lines: ["We spend hours chasing late payments.", "How do you send reminders today?", "By hand, from a spreadsheet.", "Then that is a good first automation."] },
  },
  {
    slug: "ai-development", name: "AI Development", keyword: "Custom AI development",
    seoTitle: "Custom AI Development Services | Jade AI Labs",
    description: "Custom AI development by Jade AI Labs: LLM applications, RAG systems, AI features and MVPs, built with testing, clear handover and code that you own.",
    h1: ["Custom AI development, from idea to ", "live product."],
    intro: "Custom AI development means building software around your own data and process when an off-the-shelf tool doesn't fit. We build LLM applications, search over your documents, and AI features inside products you already have. You get a working prototype first, then a tested product.",
    rightFor: "founders and product teams with a clear problem to solve.",
    pains: [
      { pain: "Our demo works, but breaks with real users.", out: "We add ", em: "tests, limits and logs." },
      { pain: "Generic chatbots don't know our business.", out: "RAG answers from ", em: "your own documents." },
      { pain: "We have an idea and no AI team.", out: "We build ", em: "the first version with you." },
    ],
    kindsTitle: "Six things we build.",
    kinds: [
      { t: "LLM applications", d: "Tools that read, write, sort or decide with a language model." },
      { t: "RAG systems", d: "Answers from your documents, with the source shown." },
      { t: "AI MVP", d: "A small first product to put in front of real users." },
      { t: "AI features", d: "Search, summaries or assistants added to your existing app." },
      { t: "Integrations", d: "Models connected to your database, CRM and internal tools." },
      { t: "Testing and monitoring", d: "Quality checks, cost limits and alerts for AI in production." },
    ],
    stack: "Python · FastAPI · TypeScript · Next.js · LangGraph · Claude · OpenAI · Gemini · Postgres · Supabase · Docker",
    faqTitle: "AI development, answered",
    faq: [
      { q: "What is RAG?", a: "RAG stands for retrieval-augmented generation. The system looks things up in your documents first, then writes an answer from what it found and shows the source." },
      { q: "Do we own the code?", a: "Yes. The code, prompts and data are yours, and they live in your accounts." },
      { q: "Which AI model will you use?", a: "The one that passes tests on your real examples at a sensible running cost. We build so that you can switch models later." },
      { q: "How long does a first version take?", a: "Most projects have a prototype you can try within two weeks. The full build depends on scope and integrations." },
      { q: "How do you stop the AI making things up?", a: "We ground answers in your data, test with real questions, show sources and let the system say it doesn't know. No AI is perfect, so important actions keep a person in the loop." },
    ],
    cta: "What would you build if you had an AI team?", ctaText: "Bring the idea. We'll tell you honestly what it takes.",
    related: ["ai-agents", "ai-consulting", "saas"],
    chat: { title: "Document assistant · demo", lines: ["What does our refund policy say about clause 4?", "Clause 4 allows refunds within 30 days.", "Where is that written?", "Policy PDF, page 4. Here is the link."] },
  },
  {
    slug: "ai-websites", name: "AI Websites", keyword: "AI website development",
    seoTitle: "AI Website Development and Design | Jade AI Labs",
    description: "AI website development by Jade AI Labs: fast, search-ready websites with a built-in assistant that answers visitors, books calls and sends leads to your CRM.",
    h1: ["Websites that answer, book and ", "sell for you."],
    intro: "An AI website is a fast, well-designed site with an assistant built in. It answers visitors from your own content, books calls, collects leads and passes them to your tools. We design it, write it, build it and set it up to be found on Google and in AI answers.",
    rightFor: "businesses whose website looks fine but brings few enquiries.",
    pains: [
      { pain: "People visit, then leave without asking.", out: "An assistant ", em: "answers on the spot." },
      { pain: "Our site is slow and hard to change.", out: "You get a fast site you can ", em: "edit yourself." },
      { pain: "Enquiries sit in an inbox for days.", out: "Each lead goes to your CRM ", em: "within seconds." },
    ],
    kindsTitle: "Six kinds of website we build.",
    kinds: [
      { t: "Business websites", d: "Clear pages for services, places and prices, with an assistant that knows them." },
      { t: "Landing pages", d: "One offer, one action, ready for your ads and tested on phones." },
      { t: "Online stores", d: "Shopify or custom, with product search and answers that understand plain questions." },
      { t: "Booking sites", d: "Live availability, deposits and reminders connected to your calendar." },
      { t: "Client portals", d: "Logins, documents and status in one private place." },
      { t: "Redesigns", d: "New design and structure, with old addresses redirected so rankings are protected." },
    ],
    stack: "Next.js · React · Shopify · WordPress · Webflow · Claude · OpenAI · Cal.com · Stripe · HubSpot · Vercel · Google Search Console",
    faqTitle: "AI websites, answered",
    faq: [
      { q: "What is an AI-powered website?", a: "It is a normal website with useful AI inside: an assistant that answers from your content, smarter search, or forms that sort and route each enquiry. The design and the writing are still done with care by people." },
      { q: "Is the website written by AI?", a: "We use AI for research and drafts, then edit by hand. Facts, prices and claims come from you. Pages that are only machine-written rarely rank or persuade." },
      { q: "Can you add an AI assistant to our current website?", a: "Yes. In most cases we add it to WordPress, Shopify, Webflow or a custom site without a redesign." },
      { q: "Will the site rank on Google?", a: "Nobody can promise a position. We build what helps: fast pages, clear structure, useful content, structured data and correct redirects. Then we watch Search Console and improve." },
      { q: "How long does a website take?", a: "A landing page usually takes one to two weeks. A full business site usually takes three to six, depending on content and connections." },
      { q: "Do we own the website?", a: "Yes. The domain, code, content and accounts are in your name." },
    ],
    cta: "What should your website do for you?", ctaText: "Send us your current address. We'll review it with you and list the changes worth making first.",
    related: ["ai-content", "ai-agents", "ai-development"],
    chat: { title: "Website assistant · example", lines: ["Do you work with small clinics?", "Yes. Would you like to see how booking works?", "Sure, tomorrow?", "Tomorrow at 10 or 3. I'll send the invite."] },
  },
  {
    slug: "ai-content", name: "AI Content Systems", keyword: "AI content automation",
    seoTitle: "AI Content Automation Services | Jade AI Labs",
    description: "AI content automation for brands and creators: turn one video or article into many posts, speed up editing and keep every piece in your voice, with approval.",
    h1: ["AI content systems that keep ", "your voice."],
    intro: "AI content automation takes the slow parts out of publishing: transcribing, cutting, captioning, drafting and scheduling. You keep the ideas and the final say. We build the system around your style, so one recording can become a week of posts.",
    rightFor: "creators, brands and agencies that publish every week.",
    pains: [
      { pain: "Editing one Reel takes all evening.", out: "Captions and cuts ", em: "are done for you." },
      { pain: "Our long videos never get reused.", out: "One video becomes ", em: "many short posts." },
      { pain: "AI drafts don't sound like us.", out: "The system learns ", em: "your style rules." },
    ],
    kindsTitle: "Six parts of a content system.",
    kinds: [
      { t: "Video editing", d: "Silence removal, captions and reframing for short video." },
      { t: "Repurposing", d: "Long videos and articles turned into posts for each platform." },
      { t: "Drafting in your voice", d: "First drafts that follow your tone and style rules." },
      { t: "Content planning", d: "Ideas and topics collected in one calendar." },
      { t: "Comments and DMs", d: "Messages sorted, with replies drafted for you to send." },
      { t: "Performance reports", d: "What worked this month, in one simple page." },
    ],
    stack: "Claude · ChatGPT · ElevenLabs · ffmpeg · n8n · Make · Notion · Airtable · YouTube · Instagram · LinkedIn",
    faqTitle: "AI content, answered",
    faq: [
      { q: "Will the content sound like AI?", a: "Not if the system is set up well. We build it from your past work and style rules, and a person approves every piece." },
      { q: "Does AI content hurt SEO?", a: "Google rewards helpful, original content however it is made, and acts against pages mass-produced to manipulate rankings. We build for quality, not volume." },
      { q: "Can it edit our videos?", a: "Yes. It can cut silences, add captions in your style and reframe for vertical video. You review the result before posting." },
      { q: "Can it post automatically?", a: "It can schedule approved posts. We recommend keeping an approval step before anything goes public." },
      { q: "Do you also create the content?", a: "Our focus is building the system and training your team to run it. We can help with the first pieces." },
    ],
    cta: "What slows your content down the most?", ctaText: "Show us how you publish today. We'll find the slowest step.",
    related: ["ai-automation", "ai-agents", "ai-consulting"],
    chat: { title: "Content system · example", lines: ["Turn this podcast into short clips.", "I found six strong moments.", "Use our caption style.", "Done. They're ready for your review."] },
  },
];

export type Industry = Base & {
  id?: string; // short name used inside the code; the address is ai-for-<id>
  group: string; // heading on the industries page
  niches?: Card[]; // smaller fields inside this industry
  who: string; // "clinics."
  intro: string;
  rightFor: string;
  usesTitle: string;
  uses: Card[];
  chatTitle: string;
  chat: [string, string];
  roiTitle: string;
  roi: { a: string; at: string; b: string; bt: string; c: string; ct: string; r: string };
  toolsTitle: string;
  tools: string[];
  trustLabel: string;
  trustTitle: string;
  trust: [string, string][];
  faqTitle: string;
  faq: QA[];
  ctaLabel: string;
  cta: string;
  ctaText: string;
};

const baseIndustries: Industry[] = [
  {
    slug: "healthcare", group: "Health", name: "Healthcare and clinics", keyword: "AI for clinics",
    seoTitle: "AI for Clinics: Receptionist and Booking | Jade AI Labs",
    description: "AI for clinics: receptionists that answer every call, WhatsApp booking, reminders and follow-ups for dental, physio, skin and general practices. Start free.",
    who: "clinics.",
    intro: "We build AI receptionists, WhatsApp booking and patient follow-ups for dental, physio, skin and general clinics. They answer every call and message, book into your calendar, and send reminders, so your front desk can focus on the patients in the room.",
    rightFor: "clinics with 1 to 10 locations.",
    usesTitle: "Six jobs your front desk can hand over.",
    uses: [
      { t: "AI receptionist", d: "Answers every call, books and reschedules, day and night." },
      { t: "WhatsApp booking", d: "Patients book, confirm or cancel in the chat they already use." },
      { t: "Reminders that cut no-shows", d: "Confirmation, reminder and easy rescheduling, sent automatically." },
      { t: "Recall and follow-ups", d: "Six-month check-ups and post-treatment check-ins, on time." },
      { t: "Reviews", d: "A friendly review request after good visits, not after every visit." },
      { t: "Intake forms", d: "New patient details collected before the visit, into your system." },
    ],
    chatTitle: "WhatsApp · 9:41 pm", chat: ["Is Dr. Shah free tomorrow morning?", "Yes, 9:30 or 11:00. Shall I book one?"],
    roiTitle: "What missed calls cost a clinic.",
    roi: { a: "15", at: " missed calls a week × ", b: "40%", bt: " would have booked × ", c: "$120", ct: " per visit = ", r: "$720 a week" },
    toolsTitle: "Tools clinics already use",
    tools: ["Practice management software", "Google Calendar", "WhatsApp Business", "Phone system", "Google Business Profile", "Email and SMS"],
    trustLabel: "Patient data and compliance", trustTitle: "Built for patient privacy from day one.",
    trust: [
      ["No medical advice.", "The agent books, reminds and answers admin questions. Clinical questions go to your staff."],
      ["Least access.", "It sees the calendar slots it needs, not full patient records."],
      ["Your rules.", "We map HIPAA (US), GDPR (UK and EU) or DPDP (India) needs during the audit, and confirm what applies to you."],
      ["You own the data.", "Conversations and logs stay in accounts you control."],
    ],
    faqTitle: "Clinic owners ask",
    faq: [
      { q: "Can AI answer my clinic's phone calls?", a: "Yes. A voice agent answers, books and reschedules using your calendar, and transfers to staff for anything clinical or urgent." },
      { q: "Can AI book appointments on WhatsApp?", a: "Yes. Patients message your WhatsApp Business number and the agent offers real open slots, books them and sends a confirmation." },
      { q: "How much does an AI receptionist cost per month?", a: "It depends on call volume and how many locations you have. You get a fixed quote for setup and running after the free audit." },
      { q: "Do patients mind talking to AI?", a: "Most care about getting booked quickly. The agent says it's an assistant and hands over to a person whenever asked." },
      { q: "Does it work with my practice software?", a: "We connect to most systems with a calendar or API. We check yours in the free audit." },
    ],
    ctaLabel: "Free missed-call audit", cta: "Find out how many patients you miss each week.",
    ctaText: "Send us a week of call logs. We'll show you the gaps and what an AI receptionist would catch.",
  },
  {
    slug: "real-estate", group: "Property and building", name: "Real estate", keyword: "AI for real estate agents",
    seoTitle: "AI for Real Estate Agents and Teams | Jade AI Labs",
    description: "AI for real estate agents: reply to property enquiries in seconds, qualify buyers, book viewings and keep every lead warm. See use cases, tools and FAQs.",
    who: "real estate.",
    intro: "We build AI that replies to property enquiries, asks the right questions, books viewings and follows up until the lead is ready. Your agents spend their time with serious buyers and sellers, not chasing messages.",
    rightFor: "agents, brokerages and property managers with steady enquiries.",
    usesTitle: "Six jobs your team can hand over.",
    uses: [
      { t: "Instant enquiry reply", d: "Portal, website and WhatsApp leads answered in seconds." },
      { t: "Buyer qualification", d: "Budget, area, timing and finance asked before the first call." },
      { t: "Viewing bookings", d: "Real calendar slots offered, confirmed and reminded." },
      { t: "Long-term follow-up", d: "Friendly check-ins until the buyer is ready to move." },
      { t: "Listing copy", d: "First drafts from your notes and photos, for you to approve." },
      { t: "Tenant requests", d: "Maintenance issues logged, sorted and sent to the right person." },
    ],
    chatTitle: "WhatsApp · Sunday, 8:12 pm", chat: ["Is the 2-bed on Park Street still available?", "Yes. Would Tuesday at 5:30 suit you for a viewing?"],
    roiTitle: "What slow replies cost an agency.",
    roi: { a: "40", at: " enquiries a month × ", b: "10%", bt: " lost to slow replies × ", c: "$500", ct: " average value = ", r: "$2,000 a month" },
    toolsTitle: "Tools property teams already use",
    tools: ["Property portals", "CRM", "WhatsApp Business", "Google Calendar", "Facebook and Instagram leads", "Email and SMS"],
    trustLabel: "Fair and careful", trustTitle: "Built to treat every lead fairly.",
    trust: [
      ["Same questions for everyone.", "The agent follows one approved script and never filters people by protected characteristics."],
      ["Facts from your listings.", "It answers only from the details you publish. Anything else goes to an agent."],
      ["People close the deal.", "Offers, negotiation and legal questions always go to your team."],
      ["You own the data.", "Leads and conversations stay in your CRM."],
    ],
    faqTitle: "Agents ask",
    faq: [
      { q: "How can real estate agents use AI?", a: "The most useful places to start are instant replies to new leads, qualification questions, viewing bookings and steady follow-up. These are frequent, clear tasks that are easy to check." },
      { q: "Will it work with my CRM?", a: "If your CRM has an API or works with Zapier or Make, we can normally connect it. We check yours in the free audit." },
      { q: "Can it answer questions about a property?", a: "Yes, from the listing details you approve. When it doesn't know, it says so and passes the question to you." },
      { q: "Will AI replace my agents?", a: "No. It handles first replies and admin, so agents have more time for viewings, advice and negotiation." },
    ],
    ctaLabel: "Free lead-response audit", cta: "How fast do you answer a new lead?",
    ctaText: "We'll walk through your enquiry process and show you where leads go cold.",
  },
  {
    slug: "ecommerce", group: "Retail and trade", name: "E-commerce and D2C", keyword: "AI for ecommerce",
    seoTitle: "AI for Ecommerce: Support and Orders | Jade AI Labs",
    description: "AI for ecommerce brands: answer order questions, handle returns, recover carts and update stock across your tools. Works with Shopify and more. Start free.",
    who: "e-commerce.",
    intro: "We build AI that answers order questions, starts returns, recovers carts and keeps your tools in sync. Customers get quick, accurate answers, and your team handles the cases that need a person.",
    rightFor: "stores that get the same support questions every day.",
    usesTitle: "Six jobs your team can hand over.",
    uses: [
      { t: "Order status", d: "Where is my order? Answered from live tracking data." },
      { t: "Returns and exchanges", d: "Policy checked, label sent and refund queued for approval." },
      { t: "Product questions", d: "Sizing, materials and compatibility, from your catalogue." },
      { t: "Cart recovery", d: "Helpful follow-ups that answer the question that stopped the sale." },
      { t: "Review requests", d: "Sent after delivery, with problems routed to support first." },
      { t: "Stock and reports", d: "Low-stock alerts and a daily sales summary." },
    ],
    chatTitle: "Website chat · 11:20 pm", chat: ["Where is my order #1042?", "It's out for delivery and due tomorrow by 6 pm."],
    roiTitle: "What repeat questions cost a store.",
    roi: { a: "300", at: " tickets a month × ", b: "60%", bt: " routine × ", c: "$4", ct: " to answer each = ", r: "$720 a month" },
    toolsTitle: "Tools stores already use",
    tools: ["Shopify", "WooCommerce", "Gorgias or Zendesk", "Klaviyo", "WhatsApp Business", "Shipping and tracking apps"],
    trustLabel: "Accuracy and control", trustTitle: "Built to protect your margins.",
    trust: [
      ["Refund limits.", "The agent follows your policy, and refunds above your limit wait for a person."],
      ["Live data only.", "Order answers come from your store, not from a guess."],
      ["Easy handover.", "Upset customers reach a person, with the full conversation attached."],
      ["You own the data.", "Customer records stay in your store and help desk."],
    ],
    faqTitle: "Store owners ask",
    faq: [
      { q: "How is AI used in ecommerce?", a: "Common uses are customer support, product recommendations, cart recovery, reviews, stock alerts and reporting. Support is often the best place to start because questions repeat." },
      { q: "Does it work with Shopify?", a: "Yes. Shopify has an API, so an agent can read orders, products and tracking details with the permissions you grant." },
      { q: "Can it process refunds?", a: "It can prepare them. You decide whether small refunds go through automatically or every refund needs approval." },
      { q: "Will it hurt our brand voice?", a: "We set it up with your tone, phrases and rules, then test it on real past tickets before customers see it." },
    ],
    ctaLabel: "Free support audit", cta: "Which question do customers ask most?",
    ctaText: "Share a sample of your tickets. We'll show you what could be answered automatically.",
  },
  {
    slug: "saas", group: "Technology", name: "SaaS and tech", keyword: "AI for SaaS companies",
    seoTitle: "AI for SaaS Companies: Support Agents | Jade AI Labs",
    description: "AI for SaaS companies: support agents that answer from your docs, smoother onboarding, faster bug triage and churn alerts. See use cases, tools and FAQs.",
    who: "SaaS.",
    intro: "We build support agents that answer from your documentation, onboarding that adapts to each user, and internal tools that save your team time. Everything connects to your product data and help desk, with clear logs.",
    rightFor: "SaaS teams whose support load grows faster than headcount.",
    usesTitle: "Six jobs your team can hand over.",
    uses: [
      { t: "Support agent", d: "Answers from your docs with the source linked, then escalates." },
      { t: "User onboarding", d: "Guides new users to the next useful step." },
      { t: "Ticket triage", d: "Labels, prioritises and routes every new ticket." },
      { t: "Bug reports", d: "Turns a vague message into clear steps for engineers." },
      { t: "Churn signals", d: "Flags accounts that go quiet, with a suggested message." },
      { t: "Feedback summary", d: "Groups requests from calls, tickets and reviews." },
    ],
    chatTitle: "In-app chat", chat: ["How do I invite my team?", "Go to Settings, then Members. Here is the short guide."],
    roiTitle: "What repeat tickets cost a SaaS team.",
    roi: { a: "500", at: " tickets a month × ", b: "50%", bt: " answered in your docs × ", c: "$6", ct: " each = ", r: "$1,500 a month" },
    toolsTitle: "Tools SaaS teams already use",
    tools: ["Intercom or Zendesk", "Slack", "Linear or Jira", "HubSpot", "Notion or GitBook", "Stripe"],
    trustLabel: "Security and quality", trustTitle: "Built to pass your own review.",
    trust: [
      ["Answers with sources.", "Every reply links to the page it came from, so mistakes are easy to spot."],
      ["Tested before launch.", "We score the agent on your past tickets and share the results with you."],
      ["Scoped access.", "Read-only by default. Any action that changes data needs approval."],
      ["You own the code.", "It runs in your accounts, with logs your team can check."],
    ],
    faqTitle: "SaaS teams ask",
    faq: [
      { q: "What can an AI support agent do for a SaaS product?", a: "It answers how-to questions from your docs, collects details for bugs, checks account status when allowed and passes hard cases to your team with context." },
      { q: "How is this different from the AI in our help desk?", a: "Built-in tools are quick to turn on and may be enough. A custom agent makes sense when it must use product data, follow your logic or work across several tools. We tell you which one fits." },
      { q: "How do you measure quality?", a: "We test on real past tickets, track how many questions are fully resolved, and review samples every month." },
      { q: "Can you add AI features inside our product?", a: "Yes. See our custom AI development service for search, summaries and assistants inside your app." },
    ],
    ctaLabel: "Free support audit", cta: "How many tickets are already answered in your docs?",
    ctaText: "Share a sample of tickets. We'll show you what an agent could resolve.",
  },
  ...moreIndustries,
];
// The address says what people search for: /labs/ai-for-insurance, not /labs/insurance.
export const industries: Industry[] = baseIndustries.map((x) => ({ ...x, id: x.slug, slug: `ai-for-${x.slug}` }));

export type Start = Card & { to?: string }; // to: the industry page
export type Country = Base & { place: string; cities: string[]; intro: string; facts: Card[]; starts: Start[]; faq: QA[]; note: string };
const country = (c: Omit<Country, "keyword">): Country => ({ ...c, keyword: `AI automation agency ${c.place}` });

const baseCountries: Country[] = [
  country({
    slug: "ai-automation-agency-usa", cities: ["New York", "San Francisco", "Los Angeles", "Austin", "Dallas", "Houston", "Miami", "Chicago", "Boston", "Seattle", "Atlanta", "Denver"], name: "United States", place: "in the USA",
    seoTitle: "AI Automation Agency in the USA | Jade AI Labs",
    description: "AI automation agency for US businesses: AI agents, voice receptionists and workflow automation, with clear quotes in US dollars before work starts.",
    intro: "Jade AI Labs works remotely with businesses across the United States. We build AI agents and automations, quote in US dollars and plan around the privacy rules for your sector and state.",
    facts: [
      { t: "Your tools", d: "We connect the CRM, calendar and phone system you already use, so your team does not start over." },
      { t: "Privacy", d: "There is no single federal privacy law. We check HIPAA for health data and state laws such as California's CCPA when they apply." },
      { t: "Calls and texts", d: "Automated calls and texts fall under the TCPA. We build consent and opt-out into the flow, and you confirm it with your counsel." },
      { t: "Currency", d: "Quotes and invoices are in US dollars, agreed before work starts." },
    ],
    starts: [
      { t: "Dental and medical offices", d: "Phone answering, booking and reminders." },
      { t: "Home services", d: "After-hours calls, quotes and job scheduling." },
      { t: "Real estate teams", d: "Instant replies and viewing bookings." },
    ],
    faq: [
      { q: "Can you work with US companies from India?", a: "Yes. The work is remote. We agree on regular calls that suit you, and you get written updates in between." },
      { q: "Are AI phone calls legal in the US?", a: "Rules depend on the type of call and on consent. AI voices in outbound calls are covered by the TCPA. Answering inbound calls is simpler, but recording rules vary by state." },
    ],
    note: "This page is general information, not legal advice.",
  }),
  country({
    slug: "ai-automation-agency-uk", cities: ["London", "Manchester", "Birmingham", "Edinburgh", "Leeds", "Bristol"], name: "United Kingdom", place: "in the UK",
    seoTitle: "AI Automation Agency in the UK | Jade AI Labs",
    description: "AI automation agency for UK businesses: AI agents, call handling and workflow automation, planned around UK GDPR and PECR from the first call.",
    intro: "Jade AI Labs works remotely with businesses across the United Kingdom. We build AI agents and automations that answer calls, chase documents and book jobs, with UK privacy rules planned in.",
    facts: [
      { t: "Calls and enquiries", d: "Agents answer missed calls and web enquiries, then pass anything unusual to your team." },
      { t: "Privacy", d: "We plan for UK GDPR and the Data Protection Act 2018: a clear purpose, little data, and a processing agreement when we handle personal data." },
      { t: "Marketing messages", d: "Electronic marketing falls under PECR, so consent and opt-out are part of the design." },
      { t: "Currency", d: "Quotes are in US dollars, with a pound sterling estimate on request." },
    ],
    starts: [
      { t: "Trades and home services", d: "Call answering, quotes and booking." },
      { t: "Letting and estate agents", d: "Enquiry replies, viewings and tenant requests." },
      { t: "Accountants and professional firms", d: "Document collection and client onboarding." },
    ],
    faq: [
      { q: "Do you follow UK GDPR?", a: "We design with UK GDPR in mind and sign a data processing agreement when we process personal data for you. You stay the data controller." },
      { q: "Can you work with a small UK business?", a: "Yes. We often start with one automation that solves one clear problem, then add more once it works." },
    ],
    note: "This page is general information, not legal advice.",
  }),
  country({
    slug: "ai-automation-agency-canada", cities: ["Toronto", "Vancouver", "Montreal", "Calgary"], name: "Canada", place: "in Canada",
    seoTitle: "AI Automation Agency in Canada | Jade AI Labs",
    description: "AI automation agency for Canadian businesses: AI agents, bilingual support and workflow automation, planned around PIPEDA, Law 25 and CASL.",
    intro: "Jade AI Labs works remotely with businesses across Canada. We build AI agents and automations that can work in English and French, and we plan for Canadian privacy and email rules from the start.",
    facts: [
      { t: "Two languages", d: "Agents can answer in English and French. We test both with your real questions before launch." },
      { t: "Privacy", d: "PIPEDA covers much of the private sector. Quebec's Law 25 and other provincial laws can add requirements." },
      { t: "Email rules", d: "CASL sets strict consent rules for commercial messages, so we record consent and make unsubscribing easy." },
      { t: "Currency", d: "Quotes are in US dollars, with a Canadian dollar estimate on request." },
    ],
    starts: [
      { t: "Clinics", d: "Booking, reminders and bilingual reception." },
      { t: "Online stores", d: "Order questions and returns in two languages." },
      { t: "Professional services", d: "Client intake and document collection." },
    ],
    faq: [
      { q: "Can your agents speak French?", a: "Yes. The models we use handle French well. We ask a French speaker on your side to review the wording for Quebec customers." },
      { q: "Where is our data stored?", a: "In accounts you control. If you need Canadian hosting, we look for services with Canadian regions during the audit." },
    ],
    note: "This page is general information, not legal advice.",
  }),
  country({
    slug: "ai-automation-agency-australia", cities: ["Sydney", "Melbourne", "Brisbane", "Perth"], name: "Australia", place: "in Australia",
    seoTitle: "AI Automation Agency in Australia | Jade AI Labs",
    description: "AI automation agency for Australian businesses: AI voice agents, booking and workflow automation, planned around the Privacy Act and the Spam Act.",
    intro: "Jade AI Labs works remotely with businesses across Australia. We build AI agents and automations that answer calls, book jobs and handle the admin that piles up after hours.",
    facts: [
      { t: "On-site teams", d: "Agents take calls and job details while your people are on site, then send them a short summary." },
      { t: "Privacy", d: "We plan for the Privacy Act and the Australian Privacy Principles, including where data is stored and who can see it." },
      { t: "Messages", d: "The Spam Act needs consent, clear identification and an unsubscribe option in commercial messages." },
      { t: "Currency", d: "Quotes are in US dollars, with an Australian dollar estimate on request." },
    ],
    starts: [
      { t: "Trades", d: "Missed calls, quotes and job reminders." },
      { t: "Allied health clinics", d: "Booking, recalls and intake forms." },
      { t: "Property managers", d: "Maintenance requests and inspection bookings." },
    ],
    faq: [
      { q: "Can an AI agent answer calls for a trades business?", a: "Yes. It can take the job details, check your calendar, book a time and text you a summary while you're on site." },
      { q: "Where is our data stored?", a: "In accounts you control. If you need Australian hosting, we look for services with Australian regions during the audit." },
    ],
    note: "This page is general information, not legal advice.",
  }),
  country({
    slug: "ai-automation-agency-uae", cities: ["Dubai", "Abu Dhabi", "Sharjah"], name: "United Arab Emirates", place: "in Dubai and the UAE",
    seoTitle: "AI Automation Agency in Dubai and the UAE | Jade AI Labs",
    description: "AI automation agency for Dubai and the UAE: WhatsApp agents, bilingual support and workflow automation, planned around the PDPL. Free first audit.",
    intro: "Jade AI Labs works remotely with businesses in Dubai, Abu Dhabi and across the UAE. We build WhatsApp, web and phone agents that reply in English and Arabic, and automations that keep leads and bookings moving.",
    facts: [
      { t: "Currency", d: "Quotes are in US dollars, with a dirham estimate on request." },
      { t: "WhatsApp first", d: "Many customers prefer WhatsApp. We build agents on the official WhatsApp Business platform." },
      { t: "Languages", d: "Agents can work in English and Arabic. We test the Arabic wording with your team before launch." },
      { t: "Privacy", d: "We plan for the federal data protection law (PDPL). DIFC and ADGM companies follow their own data rules." },
    ],
    starts: [
      { t: "Real estate", d: "Lead replies, qualification and viewings." },
      { t: "Clinics and beauty", d: "WhatsApp booking and reminders." },
      { t: "Hospitality", d: "Reservations, guest questions and reviews." },
    ],
    faq: [
      { q: "Can you build an Arabic WhatsApp agent?", a: "Yes. We build in English and Arabic, and your team reviews the Arabic replies before customers see them." },
      { q: "Do you have an office in Dubai?", a: "No. We work remotely from India, with regular calls and written updates." },
    ],
    note: "This page is general information, not legal advice.",
  }),
  country({
    slug: "ai-automation-agency-india", cities: ["Mumbai", "Pune", "Bengaluru", "Delhi NCR", "Hyderabad", "Chennai", "Ahmedabad", "Kolkata", "Jaipur", "Surat", "Kochi", "Indore", "Chandigarh"], name: "India", place: "in India",
    seoTitle: "AI Automation Agency in India | Jade AI Labs",
    description: "AI automation agency in India for growing businesses: WhatsApp agents, voice agents and workflow automation in English, Hindi and more. Free first audit.",
    intro: "Jade AI Labs is an Indian studio that works with businesses across India. We build WhatsApp agents, voice agents and automations that fit the tools Indian teams already use.",
    facts: [
      { t: "Your tools", d: "We connect what your team already uses, such as WhatsApp, Google Sheets, Tally or your CRM." },
      { t: "WhatsApp first", d: "Enquiries, bookings and order updates run on the official WhatsApp Business platform." },
      { t: "Languages", d: "English and Hindi are a good start. We test Marathi and other languages for your customers before launch." },
      { t: "Privacy", d: "We plan for the Digital Personal Data Protection Act: clear consent, limited data and simple deletion." },
    ],
    starts: [
      { t: "Clinics and diagnostics", d: "WhatsApp booking, reminders and reports." },
      { t: "Coaching institutes", d: "Admission enquiries and follow-up calls." },
      { t: "Manufacturers and distributors", d: "Quotes, order updates and daily reports." },
    ],
    faq: [
      { q: "Can the agent reply in Hindi or Marathi?", a: "Yes. Hindi works well with current models. We test Marathi and other languages on your real questions and tell you honestly how good they are." },
      { q: "Do you work with small businesses?", a: "Yes. We often start with one automation that solves one clear problem, then add more once it works." },
    ],
    note: "This page is general information, not legal advice.",
  }),
  country({
    slug: "ai-automation-agency-singapore", cities: ["Singapore"], name: "Singapore", place: "in Singapore",
    seoTitle: "AI Automation Agency in Singapore | Jade AI Labs",
    description: "AI automation agency for Singapore businesses: AI agents, multilingual support and workflow automation, planned around the PDPA. Free first audit.",
    intro: "Jade AI Labs works remotely with businesses in Singapore. We build AI agents and automations for regional teams that serve customers in several languages and markets.",
    facts: [
      { t: "Currency", d: "Quotes are in US dollars, with a Singapore dollar estimate on request." },
      { t: "Privacy", d: "We plan for the PDPA: clear purpose, consent, limited data and care when data leaves the country." },
      { t: "Languages", d: "English comes first. We can test Mandarin, Malay and Tamil with your team before launch." },
      { t: "Regional work", d: "One workflow can serve several markets, with separate rules for each country." },
    ],
    starts: [
      { t: "Finance and fintech", d: "Document checks and client onboarding." },
      { t: "Clinics", d: "Booking, reminders and patient questions." },
      { t: "Regional sales teams", d: "Lead routing and follow-up by market." },
    ],
    faq: [
      { q: "Can one agent handle several languages?", a: "Yes. The agent can detect the language and reply in it. We test each language on real questions before it goes live." },
      { q: "Do you follow the PDPA?", a: "We design with the PDPA in mind and agree in writing how personal data is handled. You stay responsible for your customers' data." },
    ],
    note: "This page is general information, not legal advice.",
  }),
  ...moreCountries,
];
export const countries: Country[] = baseCountries.map((c) => ({ ...c, starts: [...c.starts, ...(moreStarts[c.slug.replace("ai-automation-agency-", "")] ?? [])] }));

export type Guide = Base & { h1: string; answer: string; updated: string; sections: { h: string; p?: string[]; list?: string[]; table?: { head: string[]; rows: string[][] } }[]; faq: QA[] };

export const guides: Guide[] = [
  {
    slug: "ai-automation-cost", name: "AI automation cost", keyword: "AI automation cost", updated: "2026-12-22",
    seoTitle: "AI Automation Cost: What You Pay For | Jade AI Labs",
    description: "What does AI automation cost? A plain guide to setup, tool and AI usage costs, what makes a project cheaper or dearer, and how to work out if it pays back.",
    h1: "How much does AI automation cost?",
    answer: "AI automation has three costs: building it, the tools it runs on, and AI usage. The build is usually the largest. A single workflow between two apps costs far less than a system that touches many tools and needs approvals. To judge the price, compare it with the hours the task takes today.",
    sections: [
      { h: "What are you paying for?", table: { head: ["Cost", "What it covers", "How it is charged"], rows: [["Build", "Mapping, building, testing and handover", "Once, as a fixed project"], ["Tools", "n8n, Make or Zapier, plus your own apps", "Monthly, by plan or number of runs"], ["AI usage", "The model that reads, sorts and writes", "By use, usually small for text"], ["Care", "Fixes, monitoring and improvements", "Monthly, if you want it"]] } },
      { h: "What makes it cost more?", list: ["More apps to connect, or an app without an API", "Messy or missing data that needs cleaning first", "Steps that need judgement, with approvals and tests", "Sensitive data with legal requirements", "Many exceptions to the normal process"] },
      { h: "How do you keep the cost down?", list: ["Start with one task that happens every day", "Write down the steps before anyone builds", "Use the tools you already pay for", "Keep a person for the rare cases", "Agree on a fixed scope and a fixed price"] },
      { h: "Does it pay back?", p: ["Use this sum: hours saved each month × the hourly cost of the person doing the task. Then take away the monthly tool cost. Divide the build price by the result to see how many months it takes to pay back.", "For example, a task that takes 20 hours a month at $15 an hour costs $300 a month. If the tools cost $50 a month, you save about $250 a month. These are example numbers, so use your own."] },
      { h: "Should you do it yourself, hire a freelancer or use an agency?", table: { head: ["Option", "Good when", "Watch out for"], rows: [["Do it yourself", "The flow is simple and you enjoy tools", "Your time, and nobody to fix it"], ["Freelancer", "The scope is small and clear", "Support after delivery"], ["Agency", "Several systems, risk or no time in-house", "Vague quotes. Ask for a fixed scope"]] } },
    ],
    faq: [
      { q: "Is AI automation worth it for a small business?", a: "It can be, when one task takes several hours every week and follows clear steps. If the task is rare or changes each time, a checklist may be better." },
      { q: "Are there monthly costs?", a: "Yes. Expect a tool subscription and some AI usage. Both depend on how often the automation runs." },
      { q: "Can I get an exact price?", a: "Yes. After a free 30-minute audit we send a written plan and a fixed quote." },
    ],
  },
  {
    slug: "ai-agent-cost", name: "AI agent cost", keyword: "How much does an AI agent cost", updated: "2026-12-22",
    seoTitle: "How Much Does an AI Agent Cost? | Jade AI Labs",
    description: "How much does an AI agent cost? See what you pay for, why voice agents cost more to run than chat, what raises the price and which questions to ask first.",
    h1: "How much does an AI agent cost?",
    answer: "The cost of an AI agent depends on what it can do on its own. An agent that answers questions from your documents is the simplest. One that books, updates systems and works across channels costs more, because every action must be connected and tested. You pay for the build, then for running it.",
    sections: [
      { h: "Which type of agent do you need?", table: { head: ["Type", "What it does", "Relative cost"], rows: [["Knowledge assistant", "Answers from your documents", "Lowest"], ["Chat agent", "Answers and does one or two actions", "Low to medium"], ["Voice agent", "Handles live phone calls", "Medium, plus call minutes"], ["Multi-agent system", "Runs a process across several tools", "Highest"]] } },
      { h: "What does it cost to run?", p: ["Chat agents mostly pay for AI usage and hosting. Voice agents also pay for the phone line, speech recognition and the voice, charged by the minute. That is why call volume matters so much for a voice agent."] },
      { h: "What raises the price?", list: ["Each extra system the agent reads or updates", "Actions that move money or change records", "Several languages or channels at launch", "Strict privacy rules, such as health data", "High quality targets that need more testing"] },
      { h: "What should a quote include?", list: ["The exact job the agent will do, and what it will not do", "The systems it connects to", "How it is tested, and what counts as good enough", "What happens when it doesn't know the answer", "Who owns the code, prompts and data", "Monthly running costs at your real volume"] },
      { h: "How should you start?", p: ["Start with one channel and one job. Run it for a few weeks, read the conversations and fix the gaps. Then add the next job. This costs less than building everything at once, and you learn what your customers really ask."] },
    ],
    faq: [
      { q: "Why do AI agent quotes vary so much?", a: "Because the word covers everything from a simple chatbot to a system that runs a whole process. Compare what each quote includes, not only the total." },
      { q: "Is a voice agent cheaper than a receptionist?", a: "It can be for routine calls and after-hours cover. It works best alongside people, not as a full replacement." },
      { q: "Can I start with a small version?", a: "Yes, and we recommend it. One job on one channel shows you the value before you spend more." },
    ],
  },
];

export const getService = (s: string) => services.find((x) => x.slug === s);
export const getIndustry = (s: string) => industries.find((x) => x.slug === s || x.id === s);
export const getCountry = (s: string) => countries.find((x) => x.slug === s);
export const getGuide = (s: string) => guides.find((x) => x.slug === s);
export const labsName = (slug: string) => (getService(slug) ?? getIndustry(slug) ?? getCountry(slug))?.name ?? slug;
