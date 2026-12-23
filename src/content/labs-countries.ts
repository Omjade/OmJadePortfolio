import type { Country } from "./labs";

// More country pages. Each has facts that are true only for that market; never copy one and swap the name.
const note = "This page is general information, not legal advice.";
type C = Omit<Country, "keyword" | "note" | "slug"> & { id: string };
const c = ({ id, ...x }: C): Country => ({ ...x, slug: `ai-automation-agency-${id}`, keyword: `AI automation agency ${x.place}`, note });

export const moreCountries: Country[] = [
  c({
    id: "ireland", name: "Ireland", place: "in Ireland", cities: ["Dublin", "Cork", "Galway", "Limerick"],
    seoTitle: "AI Automation Agency in Ireland | Jade AI Labs",
    description: "AI automation agency for Irish businesses: AI agents, call answering and workflow automation, with GDPR and the EU AI Act planned in from the start.",
    intro: "Jade AI Labs works remotely with businesses across Ireland. We build AI agents and automations that answer calls, chase paperwork and keep bookings full, with EU privacy rules planned in.",
    facts: [
      { t: "Calls and enquiries", d: "Agents answer missed calls and web enquiries, then pass anything unusual to your team." },
      { t: "Privacy", d: "GDPR applies, with the Data Protection Commission as regulator. We sign a processing agreement when we handle personal data." },
      { t: "EU AI Act", d: "Some systems need clear labels or extra checks. We tell you early if your idea falls under stricter rules." },
      { t: "Currency", d: "Quotes are in US dollars, with a euro estimate on request." },
    ],
    starts: [
      { t: "Trades and home services", d: "Missed calls, quotes and job booking." },
      { t: "Hotels and guesthouses", d: "Guest questions, bookings and reviews." },
      { t: "Accountants", d: "Document chasing before filing deadlines." },
    ],
    faq: [
      { q: "Can you work with a small Irish business?", a: "Yes. We often start with one automation that solves one problem, then add more once it works." },
      { q: "Can our data stay in the EU?", a: "In most cases, yes. We choose tools with EU regions and agree on where data is stored before we build." },
    ],
  }),
  c({
    id: "new-zealand", name: "New Zealand", place: "in New Zealand", cities: ["Auckland", "Wellington", "Christchurch", "Hamilton"],
    seoTitle: "AI Automation Agency in New Zealand | Jade AI Labs",
    description: "AI automation agency for New Zealand businesses: AI voice agents, booking and workflow automation, planned around the Privacy Act 2020 from the start.",
    intro: "Jade AI Labs works remotely with businesses across New Zealand. We build AI agents and automations that answer calls, take bookings and cut admin for small teams.",
    facts: [
      { t: "Languages", d: "English comes first. We can test te reo Māori greetings and phrases with your team before launch." },
      { t: "Privacy", d: "We plan for the Privacy Act 2020, including its rules on sending personal information overseas." },
      { t: "Messages", d: "Commercial emails and texts need consent, clear sender details and an unsubscribe option." },
      { t: "Currency", d: "Quotes are in US dollars, with a New Zealand dollar estimate on request." },
    ],
    starts: [
      { t: "Trades", d: "Calls answered while you're on site." },
      { t: "Tourism operators", d: "Bookings and questions from overseas visitors." },
      { t: "Farming and rural services", d: "Orders, reminders and simple reports." },
    ],
    faq: [
      { q: "Can you work with a small New Zealand business?", a: "Yes. We often start with one automation that solves one clear problem, then add more once it works." },
      { q: "Can an agent answer overnight enquiries?", a: "Yes. It can reply to overseas customers at night and leave your team a summary each morning." },
    ],
  }),
  c({
    id: "south-africa", name: "South Africa", place: "in South Africa", cities: ["Johannesburg", "Cape Town", "Durban", "Pretoria"],
    seoTitle: "AI Automation Agency in South Africa | Jade AI Labs",
    description: "AI automation agency for South African businesses: WhatsApp agents, call handling and workflow automation, planned around POPIA. Free first audit.",
    intro: "Jade AI Labs works remotely with businesses across South Africa. We build for WhatsApp first, because that is where many customers already are.",
    facts: [
      { t: "Languages", d: "English is a good start. We test Afrikaans, isiZulu and others on your real questions before launch." },
      { t: "Privacy", d: "We plan for POPIA: a clear purpose, only the data you need, and consent for direct marketing." },
      { t: "WhatsApp first", d: "Agents run on the official WhatsApp Business platform, not on unofficial tools." },
      { t: "Power and network cuts", d: "Automations run in the cloud, so they keep working when your office is offline." },
    ],
    starts: [
      { t: "Medical and dental practices", d: "WhatsApp booking and reminders." },
      { t: "Insurance and finance teams", d: "Document collection and follow-up." },
      { t: "Property agencies", d: "Lead replies and viewing bookings." },
    ],
    faq: [
      { q: "Can the agent speak more than English?", a: "Yes. We can test Afrikaans, isiZulu and others on your real questions, and we tell you honestly how well each one works." },
      { q: "Do you quote in rand?", a: "Quotes are in US dollars. We can add a rand estimate so you can compare." },
    ],
  }),
  c({
    id: "germany", name: "Germany", place: "in Germany", cities: ["Berlin", "Munich", "Hamburg", "Frankfurt", "Cologne", "Stuttgart", "Düsseldorf"],
    seoTitle: "AI Automation Agency in Germany | Jade AI Labs",
    description: "AI automation agency for German companies: AI agents, document processing and workflow automation, planned around GDPR, the EU AI Act and works councils.",
    intro: "Jade AI Labs works remotely with companies across Germany. We work in English, build agents that speak German, and document how data moves so your data protection officer can check it.",
    facts: [
      { t: "Currency", d: "Quotes are in US dollars, with a euro estimate on request." },
      { t: "Privacy", d: "GDPR and the Federal Data Protection Act (BDSG) apply. We prepare a processing agreement and a clear data-flow description." },
      { t: "Works councils", d: "If a tool could monitor staff, the Betriebsrat may have a say. We help you describe the system early." },
      { t: "Marketing calls", d: "Advertising calls and emails need prior consent in most cases, so agents only contact people who agreed." },
    ],
    starts: [
      { t: "Manufacturers", d: "Quotes, order updates and supplier emails." },
      { t: "Tax and law firms", d: "Document intake and client reminders." },
      { t: "Online shops", d: "Order questions and returns in German and English." },
    ],
    faq: [
      { q: "Can the agent write in formal German?", a: "Yes. We set the tone, including Sie or du, and your team approves the wording before customers see it." },
      { q: "Can everything be hosted in the EU?", a: "Often, yes. We can use EU regions, or run n8n on your own server when you need more control." },
    ],
  }),
  c({
    id: "france", name: "France", place: "in France", cities: ["Paris", "Lyon", "Marseille", "Toulouse", "Lille", "Bordeaux"],
    seoTitle: "AI Automation Agency in France | Jade AI Labs",
    description: "AI automation agency for French companies: AI agents that answer in French, support automation and document processing, planned around GDPR and the CNIL.",
    intro: "Jade AI Labs works remotely with companies across France. We work with you in English and build agents that answer your customers in natural French.",
    facts: [
      { t: "Currency", d: "Quotes are in US dollars, with a euro estimate on request." },
      { t: "Privacy", d: "GDPR applies and the CNIL publishes guidance on AI. We keep the purpose clear and the data small." },
      { t: "Language", d: "Customers expect good French. A French speaker on your side reviews replies before launch." },
      { t: "EU AI Act", d: "People should know when they are talking to AI. We build that notice into every agent." },
    ],
    starts: [
      { t: "Hotels and restaurants", d: "Reservations and questions in several languages." },
      { t: "Fashion and beauty shops", d: "Product advice, orders and returns." },
      { t: "Clinics and practices", d: "Appointment requests and reminders." },
    ],
    faq: [
      { q: "Do you speak French?", a: "We work in English. The agents can speak French, and your team approves the wording." },
      { q: "Can the agent handle tourists?", a: "Yes. It can detect the language and reply in it, then give your team a summary in French." },
    ],
  }),
  c({
    id: "netherlands", name: "Netherlands", place: "in the Netherlands", cities: ["Amsterdam", "Rotterdam", "The Hague", "Utrecht", "Eindhoven"],
    seoTitle: "AI Automation Agency in the Netherlands | Jade AI Labs",
    description: "AI automation agency for Dutch businesses: AI agents, logistics updates and workflow automation in English and Dutch, with GDPR and the EU AI Act in mind.",
    intro: "Jade AI Labs works remotely with businesses across the Netherlands. English works well for the project, and your agents can answer customers in Dutch or English.",
    facts: [
      { t: "Two languages", d: "Agents can answer in Dutch and English. Your team approves the Dutch wording before launch." },
      { t: "Privacy", d: "GDPR (AVG) applies, supervised by the Autoriteit Persoonsgegevens. We document what data is used and why." },
      { t: "Trade and transport", d: "Many teams depend on status emails and spreadsheets. Those are strong first projects." },
      { t: "Currency", d: "Quotes are in US dollars, with a euro estimate on request." },
    ],
    starts: [
      { t: "Logistics companies", d: "Shipment updates and document checks." },
      { t: "Online shops", d: "Customer questions in Dutch and English." },
      { t: "Recruitment agencies", d: "Candidate questions and interview scheduling." },
    ],
    faq: [
      { q: "Can AI help with recruitment?", a: "It can answer questions and plan interviews. Ranking or rejecting people is treated as high risk under the EU AI Act, so we keep those decisions with your team." },
      { q: "Can it connect to our transport software?", a: "If the software has an API, exports or email updates, usually yes. We check it in the free audit." },
    ],
  }),
  c({
    id: "switzerland", name: "Switzerland", place: "in Switzerland", cities: ["Zurich", "Geneva", "Basel", "Bern", "Lausanne"],
    seoTitle: "AI Automation Agency in Switzerland | Jade AI Labs",
    description: "AI automation agency for Swiss companies: multilingual AI agents and careful workflow automation, planned around the revised Data Protection Act (FADP).",
    intro: "Jade AI Labs works remotely with companies across Switzerland. We build agents that move between German, French, Italian and English, with tight control over data.",
    facts: [
      { t: "Four working languages", d: "One agent can serve German, French, Italian and English speakers, with approved wording in each." },
      { t: "Privacy", d: "The revised Data Protection Act (FADP) applies. If you also serve EU customers, GDPR can apply too." },
      { t: "Data location", d: "Some firms want data kept in Switzerland. We look for Swiss regions or self-hosted tools when that matters." },
      { t: "Currency", d: "Quotes are in US dollars, with a Swiss franc estimate on request." },
    ],
    starts: [
      { t: "Private clinics", d: "Appointments and questions in several languages." },
      { t: "Trustees and advisers", d: "Document intake and client reminders." },
      { t: "Hotels", d: "Guest messages before, during and after a stay." },
    ],
    faq: [
      { q: "Can the agent understand Swiss German?", a: "Written messages are usually fine. Spoken dialect is harder, so we test it with real callers before we recommend a voice agent." },
      { q: "Can we keep client data out of public AI tools?", a: "Yes. We can use business accounts with strict terms, or open models on servers you control." },
    ],
  }),
  c({
    id: "sweden", name: "Sweden", place: "in Sweden", cities: ["Stockholm", "Gothenburg", "Malmö", "Uppsala"],
    seoTitle: "AI Automation Agency in Sweden | Jade AI Labs",
    description: "AI automation agency for Swedish companies: support agents, internal assistants and workflow automation in English and Swedish, with GDPR planned in.",
    intro: "Jade AI Labs works remotely with companies in Sweden and the wider Nordic region. We work in English and build agents that answer in Swedish, Norwegian, Danish or Finnish where it helps.",
    facts: [
      { t: "Nordic languages", d: "One setup can serve several Nordic markets. We test each language with native speakers on your side." },
      { t: "Privacy", d: "GDPR applies, supervised in Sweden by IMY. We keep personal data to what the task needs." },
      { t: "Small teams", d: "High labour costs make even one automated routine task worthwhile for a small company." },
      { t: "Currency", d: "Quotes are in US dollars, with a Swedish krona estimate on request." },
    ],
    starts: [
      { t: "Software companies", d: "Support answers from your documentation." },
      { t: "Property managers", d: "Tenant requests and maintenance updates." },
      { t: "Online shops", d: "Orders and returns across Nordic countries." },
    ],
    faq: [
      { q: "Can one agent cover all Nordic languages?", a: "Often, yes. Quality differs between languages, so we test each one and launch only those that pass." },
      { q: "Do we need a big project to start?", a: "No. A free audit and one clear automation is a good first step." },
    ],
  }),
  c({
    id: "saudi-arabia", name: "Saudi Arabia", place: "in Saudi Arabia", cities: ["Riyadh", "Jeddah", "Dammam", "Khobar"],
    seoTitle: "AI Automation Agency in Saudi Arabia | Jade AI Labs",
    description: "AI automation agency for Saudi businesses: Arabic and English WhatsApp agents, booking and workflow automation, planned around the Saudi PDPL. Start free.",
    intro: "Jade AI Labs works remotely with businesses in Saudi Arabia. We build Arabic and English agents for WhatsApp, web and phone, and we plan around your Sunday to Thursday week.",
    facts: [
      { t: "Working week", d: "We cover Sundays, when your week starts and most agencies are closed." },
      { t: "WhatsApp first", d: "Agents run on the official WhatsApp Business platform, not on unofficial tools." },
      { t: "Privacy", d: "The Personal Data Protection Law (PDPL) applies, overseen by SDAIA, with rules on moving data abroad." },
      { t: "Arabic", d: "We test Saudi dialect as well as formal Arabic, and your team approves every template." },
    ],
    starts: [
      { t: "Clinics", d: "WhatsApp booking in Arabic and English." },
      { t: "Real estate developers", d: "Lead replies, qualification and visits." },
      { t: "Restaurants and retail", d: "Orders, branch questions and offers." },
    ],
    faq: [
      { q: "Can the agent understand Saudi dialect?", a: "Current models handle a lot of it. We test with your real messages and pass unclear ones to your team." },
      { q: "Can data stay inside the Kingdom?", a: "Some cloud providers offer local regions. We check what your sector requires during the audit." },
    ],
  }),
  c({
    id: "philippines", name: "Philippines", place: "in the Philippines", cities: ["Manila", "Makati", "Cebu City", "Davao City"],
    seoTitle: "AI Automation Agency in the Philippines | Jade AI Labs",
    description: "AI automation agency for Philippine businesses and BPO teams: Messenger agents, agent-assist tools and workflow automation, with the Data Privacy Act in mind.",
    intro: "Jade AI Labs works remotely with businesses and support teams in the Philippines. We build tools that help your people answer faster, and agents that cover the simple questions.",
    facts: [
      { t: "Messenger first", d: "Many customers write on Facebook Messenger, so we connect there as well as on web chat." },
      { t: "Support teams", d: "For BPO teams, AI works well beside people: draft replies, call notes and quality checks." },
      { t: "Privacy", d: "The Data Privacy Act of 2012 applies, supervised by the National Privacy Commission." },
      { t: "Languages", d: "Agents can reply in English and Filipino. We test both with your team before launch." },
    ],
    starts: [
      { t: "BPO and support teams", d: "Draft replies, summaries and quality checks." },
      { t: "Online sellers", d: "Messenger orders and delivery questions." },
      { t: "Schools and training centres", d: "Enrolment questions and reminders." },
    ],
    faq: [
      { q: "Can the agent reply in Taglish?", a: "Yes, and we tune the tone with your team so it sounds natural and polite." },
      { q: "Will this replace our support staff?", a: "It is best at drafts and routine questions. Your people handle judgement, complaints and relationships." },
    ],
  }),
  c({
    id: "nigeria", name: "Nigeria", place: "in Nigeria", cities: ["Lagos", "Abuja", "Port Harcourt", "Ibadan"],
    seoTitle: "AI Automation Agency in Nigeria | Jade AI Labs",
    description: "AI automation agency for Nigerian businesses: WhatsApp sales and support agents, payment follow-up and workflow automation, with NDPA rules in mind.",
    intro: "Jade AI Labs works remotely with businesses in Nigeria. We build WhatsApp agents and automations that reply fast, use little data and keep your sales organised.",
    facts: [
      { t: "WhatsApp first", d: "Sales and support often happen on WhatsApp, so that is where we start." },
      { t: "Light on data", d: "We keep messages short and pages small, so they work well on mobile connections." },
      { t: "Privacy", d: "The Nigeria Data Protection Act 2023 applies. We record consent and limit what is stored." },
      { t: "Currency", d: "Quotes are in US dollars, with a naira estimate on request." },
    ],
    starts: [
      { t: "Online sellers", d: "Product questions, orders and delivery updates." },
      { t: "Fintech and lending teams", d: "Onboarding questions and document checks." },
      { t: "Schools", d: "Admission enquiries and fee reminders." },
    ],
    faq: [
      { q: "Can the agent confirm bank transfers?", a: "It can check a payment through your provider's API. It should never confirm a payment from a screenshot." },
      { q: "Can it chat in Pidgin?", a: "It can understand a lot of Nigerian Pidgin. We test replies with your team and set the style you prefer." },
    ],
  }),
  c({
    id: "kenya", name: "Kenya", place: "in Kenya", cities: ["Nairobi", "Mombasa", "Kisumu", "Nakuru"],
    seoTitle: "AI Automation Agency in Kenya | Jade AI Labs",
    description: "AI automation agency for Kenyan businesses: WhatsApp agents, M-Pesa order follow-up and workflow automation, planned around the Data Protection Act 2019.",
    intro: "Jade AI Labs works remotely with businesses in Kenya. We connect the tools you already use, from WhatsApp to mobile money and spreadsheets, so orders and follow-ups stop slipping.",
    facts: [
      { t: "Mobile money", d: "Many orders are paid with M-Pesa. We can match payments to orders through official APIs." },
      { t: "Languages", d: "Agents can reply in English and Swahili. We test both on your real messages." },
      { t: "Privacy", d: "The Data Protection Act 2019 applies, and some businesses must register with the regulator, the ODPC." },
      { t: "Currency", d: "Quotes are in US dollars, with a Kenyan shilling estimate on request." },
    ],
    starts: [
      { t: "Tour operators", d: "Trip enquiries, quotes and follow-up." },
      { t: "Clinics", d: "Appointment booking and reminders." },
      { t: "Shops and distributors", d: "Orders, payments and stock alerts." },
    ],
    faq: [
      { q: "Can it send M-Pesa payment requests?", a: "Yes, through the official API and a business account. You approve the amounts and rules." },
      { q: "Do you build for small companies?", a: "Yes. One useful automation is a sensible start, and the audit is free." },
    ],
  }),
];
