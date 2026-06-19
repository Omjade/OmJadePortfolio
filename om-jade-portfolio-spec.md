# Om Jade — Personal Portfolio Website
## Build Specification for Claude Code

---

## 1. PROJECT OVERVIEW

Build a single-page, scroll-based personal portfolio website for **Om Vinayak Jade**, a Generative AI Engineer and final-year B.Tech student. The site must feel like professional engineering work, not a generic AI-generated portfolio template. No emojis anywhere in the UI. No stock "AI startup" gradient look.

**Tech stack:**
- Next.js (App Router)
- Tailwind CSS
- Framer Motion (for scroll-triggered reveals — used deliberately, not scattered everywhere)
- Deploy target: Vercel

**Tone:** Precise, engineering-grade, quietly confident. This is a systems builder's site, not a marketing landing page.

---

## 2. DESIGN SYSTEM — FOLLOW EXACTLY

### Color tokens
```
--bg-primary:    #0B0D10   (deep graphite, near-black but warmer than pure black)
--bg-secondary:  #14171B   (panel background, slightly lighter than primary)
--text-primary:  #EDEAE3   (warm off-white, not pure white)
--text-secondary:#9CA3AF   (muted slate for body copy)
--text-tertiary: #6B7280   (captions, metadata)
--accent:        #D97D3F   (amber/copper signal color — the ONE accent color)
--accent-dim:    #8C5530   (dimmed accent for hover states / secondary emphasis)
--border:        #1F2329   (hairline borders, very subtle)
--border-bright: #2A2F36   (slightly brighter border for active/focus states)
```

Do NOT use: purple/violet gradients, neon green, generic SaaS blue, cream backgrounds, pure black (#000000), pure white (#FFFFFF).

### Typography
- **Display/headings:** `IBM Plex Mono` or `JetBrains Mono` — used for section labels, eyebrows, headings, and anything that should feel like system output or terminal text. Weight 500–600.
- **Body:** `General Sans` or `Inter` — used for paragraph copy, descriptions. Weight 400.
- **Numerals/metadata:** Same mono family as display, tabular figures where possible (dates, stats, percentages).

Type scale (rem):
- Hero headline: 4.5rem desktop / 2.25rem mobile
- Section heading: 2rem
- Body: 1rem, line-height 1.7
- Caption/label: 0.75rem, letter-spacing 0.08em, uppercase

### Layout signature — THE ONE DISTINCTIVE ELEMENT
A persistent **left-side status rail** (desktop only, hidden on mobile), fixed position, ~80px wide, running the full height of the viewport. It behaves like a build/monitoring log:

- Shows each section name in mono font, vertically stacked, rotated -90deg OR stacked normally with small connecting tick marks
- As the user scrolls, the current section's label highlights in the accent color, others stay dimmed in text-tertiary
- A small animated dot or pulse next to the active section label
- Visually it should read like a system status panel, not a typical "scroll progress dot nav"

This rail is the signature. Keep everything else around it quiet and restrained.

### Motion principles
- Scroll-triggered reveals using Framer Motion's `whileInView`, triggered once, subtle (8–12px translate + opacity fade, 400-500ms ease-out)
- NO floating/bouncing decorative elements, no parallax gimmicks, no excessive hover scale effects
- Signature motion moment: Project cards reveal with a brief "compile" effect — a thin amber cursor/line blinks at the top of the card for ~200ms before the content fades in, evoking a terminal completing a build step. Use sparingly, only on project cards.
- Respect `prefers-reduced-motion` — disable all animation if set.

### General rules
- No emoji anywhere
- No rounded-pill buttons with drop shadows (generic SaaS look) — use sharp-ish corners (4–6px radius max) with hairline borders, fill on hover
- No decorative numbered markers (01/02/03) unless representing genuine sequence
- Mobile-first responsive, test down to 375px width
- Visible keyboard focus states on all interactive elements
- Dark mode only (no light mode toggle needed)

---

## 3. SITE STRUCTURE (single page, anchor-linked sections)

Navigation: minimal top bar, fixed, mostly transparent until scroll (then gets a subtle backdrop-blur + border-bottom). Logo/name on left, anchor links on right (Work, Experience, Skills, Contact), Resume button (accent-filled, stands out).

### Section order:
1. Hero
2. About
3. Projects
4. Experience
5. Skills
6. Writing (optional small section)
7. Contact / Footer

---

## 4. CONTENT — USE EXACTLY AS WRITTEN BELOW

### 4.1 Hero Section

**Eyebrow label (mono, small, accent color):**
`GENERATIVE AI ENGINEER`

**Headline (large, display mono):**
`I build AI systems that ship.`

**Subheadline (body font, text-secondary):**
Production-grade LLM applications, agentic workflows, and intelligent automation systems — from rapid prototyping to full deployment. Currently building at Aqeeq Technologies.

**CTA buttons:**
- Primary (accent fill): "View Resume" → links to resume PDF
- Secondary (outline): "GitHub" → https://github.com/Omjade
- Secondary (outline): "LinkedIn" → https://linkedin.com/in/om-jade
- Secondary (outline): "Email" → mailto:omjade2854@gmail.com

**Background treatment:** Subtle animated grid or dot pattern in bg-secondary tone, very low opacity, almost imperceptible — suggests system/infrastructure without being loud. No particle effects, no 3D objects.

---

### 4.2 About Section

**Section label:** `ABOUT`

**Heading:** `From mechanical systems to intelligent ones.`

**Body copy:**

I'm Om Jade, a final-year B.Tech student in Artificial Intelligence and Data Science at K.K. Wagh Institute of Engineering Education and Research, Nashik, graduating July 2026 with a CGPA of 9.39 out of 10.

I started in Mechanical Engineering, completing a Diploma with First Class Distinction, before discovering that the engineering problems I found most interesting weren't mechanical at all — they were intelligent. That pivot led me into AI and data science, and I haven't looked back.

I'm currently interning as an AI/ML Software Engineer at Aqeeq Technologies, where I build production-grade Generative AI systems: LLM pipelines, agentic workflows, FastAPI microservices, and AI-powered backend integrations used by real businesses and thousands of active users daily.

**Inline stats row (mono numerals, small grid of 3-4):**
- `9.39 / 10` — CGPA
- `41%` — OCR accuracy improvement shipped to production
- `63%` — Operational cost reduction via serverless deployment
- `2` — Research papers published

---

### 4.3 Projects Section

**Section label:** `SELECTED WORK`

**Heading:** `Things I've built and shipped.`

Build each project as a card with: title, one-line tagline, 2-3 sentence description, tech stack as small mono tags, and GitHub/Live links. Apply the "compile" reveal animation described above.

**Project 1: SmartBiz AI**
*No-code automated data and BI analytics platform*

Built a full-stack AI-native analytics platform for SMEs featuring automated ETL preprocessing pipelines, ML-driven predictive insights, and conversational AI for natural language and voice queries. Adopted by 6+ businesses, reducing reporting time by 30%. Research paper published 2025.

Tech: `Python` `React` `TypeScript` `PostgreSQL` `Supabase` `OpenAI` `Google Gemini`
GitHub: https://github.com/Omjade/SmartBizAI

---

**Project 2: Examify — AI Document Pipeline**
*Production OCR and document processing system*

Built and optimized a production-grade document processing pipeline used daily by thousands of active students. Improved OCR accuracy by 41% through model optimization and advanced preprocessing. Built an automated evaluation harness to catch accuracy regressions before they reach production.

Tech: `Python` `FastAPI` `Docker` `AWS` `Hugging Face` `CI/CD`

---

**Project 3: CortexRAG**
*Contextual reasoning RAG chatbot*

Built a Retrieval-Augmented Generation chatbot delivering accurate, context-aware responses using vector databases and LangGraph orchestration. Designed the full RAG pipeline: document ingestion, chunking, vector embedding, retrieval, and LLM response generation.

Tech: `Python` `LangChain` `LangGraph` `FAISS` `Streamlit` `OpenAI`
GitHub: https://github.com/Omjade/RAG-AI-Reasoning-Chatbot

---

**Project 4: IPL Performance Analytics**
*End-to-end data engineering and analytics pipeline*

Designed an end-to-end pipeline analyzing 5,000+ IPL match records using Apache Spark on Databricks. Delivered insights through Power BI dashboards and ML models, reducing manual reporting time by 10%.

Tech: `Python` `MySQL` `Apache Spark` `Databricks` `AWS S3` `Power BI`
GitHub: https://github.com/Omjade/IPL-Performance-Data-Analytics

---

**Project 5: MockMaster**
*AI-powered mock interview platform*

Built a full-stack platform simulating real-time, role-specific mock interviews with AI-generated questions and personalized feedback. Used by 15+ students, reducing interview preparation cycles by 12%.

Tech: `ReactJS` `Next.js` `Google Gemini API` `PostgreSQL` `Clerk`

---

### 4.4 Experience Section

**Section label:** `EXPERIENCE`

**Heading:** `Where I've worked.`

Display as a clean vertical timeline (mono dates on left, content on right), NOT numbered 01/02/03 markers — use a thin connecting vertical line with small dots at each entry instead, since this is a genuine reverse-chronological sequence.

**Entry 1**
`Jan 2026 — Present`
**AI/ML Software Engineer Intern** · Aqeeq Technologies · Nashik, India

Researching, prototyping, and shipping production-grade Generative AI systems — LLM pipelines, agentic workflows, FastAPI microservices, and AI-powered backend integrations across real enterprise use cases. Built and deployed agentic AI workflows using LangChain, LangGraph, OpenAI, and Claude, with enterprise automation using n8n.

---

**Entry 2**
`May 2025 — Nov 2025`
**Research Intern, AI & Data Analytics** · Save Ancient Studies Alliance (SASA) · Remote, USA

Designed and implemented ETL workflows using Python and SQL to extract, clean, and preprocess large unstructured historical datasets. Built Power BI dashboards to surface KPI-driven insights for globally distributed research teams.

---

**Entry 3**
`Jan 2025 — Feb 2025`
**AI Intern** · All India Council for Technical Education (AICTE) · Remote

Built MediGenie, a Generative AI healthcare symptom checker using LangChain, OpenAI, Hugging Face, and Streamlit, applying RAG-based conversational AI design for real-time patient interaction.

---

### 4.5 Skills Section

**Section label:** `STACK`

**Heading:** `What I work with.`

Display as grouped categories in a clean grid (not a messy tag cloud) — each category as a small panel with a mono category label and skills listed cleanly below.

**AI / GenAI & ML**
Python, LangChain, LangGraph, RAG, Prompt Engineering, FastAPI, n8n, Hugging Face, TensorFlow, Scikit-learn, XGBoost, NLP, Deep Learning, MLOps

**Data Engineering**
SQL, Apache Spark, Airflow, dbt, Snowflake, PostgreSQL, MySQL, ETL/ELT Pipelines

**Cloud & DevOps**
AWS, Docker, RunPod, GitHub, CI/CD

**Analytics & Visualization**
Pandas, NumPy, Power BI, Streamlit, EDA, A/B Testing

**Software Engineering**
DSA, System Design, REST APIs, Microservices, React, TypeScript

---

### 4.6 Writing Section (optional, small)

**Section label:** `WRITING`

**Heading:** `Notes on AI, occasionally.`

Brief intro line: I write about practical AI development on LinkedIn, reaching 10K+ monthly views.

Link out to LinkedIn profile as the primary CTA here rather than embedding posts.

---

### 4.7 Contact / Footer Section

**Section label:** `CONTACT`

**Heading:** `Let's talk.`

**Body:** Open to full-time roles in Generative AI Engineering, Agentic AI, Machine Learning, and Data Science. Based in Nashik, India — remote-ready.

**Contact links (large, clickable, mono font):**
- Email: omjade2854@gmail.com
- GitHub: github.com/Omjade
- LinkedIn: linkedin.com/in/om-jade
- Twitter/X: @omjade2854

**Footer bottom line (small, text-tertiary):**
`Om Vinayak Jade — Built with care.` and current year, no "Made with [framework]" badges.

---

## 5. METADATA / SEO

```
Title: Om Jade — Generative AI Engineer
Description: Generative AI Engineer building production-grade LLM applications, agentic workflows, and intelligent automation systems.
```

Add Open Graph tags for link previews (title, description, a simple dark-background OG image with name + title text, no photo needed for OG image).

---

## 6. WHAT TO AVOID (explicit anti-patterns)

- Generic "AI portfolio" purple-to-blue gradient backgrounds
- Floating 3D shapes, blob animations, particle.js backgrounds
- Glassmorphism cards with heavy blur and white borders
- Emoji in headings or buttons
- Numbered 01/02/03 markers used decoratively where there's no real sequence
- Overly bouncy spring animations on every hover
- Stock photography or generic illustration assets
- "Hire Me" or salesy CTA language — keep tone factual and confident, not eager

---

## 7. BUILD NOTES

- Use semantic HTML throughout
- Ensure all animations respect `prefers-reduced-motion: reduce`
- Test the status rail navigation carefully — it should accurately reflect scroll position using IntersectionObserver, not just scroll percentage
- Keep bundle size reasonable — avoid unnecessary animation libraries beyond Framer Motion
- Resume PDF should live in `/public/resume.pdf` and be linked directly, not via external Drive link, once the user has the final file ready to add
