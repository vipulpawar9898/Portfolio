<div align="center">

# Vipul Pawar — AI Engineer Portfolio

**A single-page developer portfolio with a built-in AI assistant that answers questions about me, grounded in the live content of the page.**

![Next.js](https://img.shields.io/badge/Next.js-14-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-11-0055FF?logo=framer&logoColor=white)
![Groq](https://img.shields.io/badge/LLM-Groq-F55036)
![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000000?logo=vercel&logoColor=white)

</div>

---

## Overview

This is the personal portfolio of **Vipul Pawar**, an AI Engineer focused on Voice AI, GraphRAG and scalable AI architecture (B.Tech ECE, IIIT Nagpur).

It is a Next.js 14 App Router site with one page made of stacked sections, plus a floating **AI Assistant**. Visitors can ask the assistant about my experience, projects or education. It answers by reading the text currently rendered on the page, so its answers always match what the site says and there is no separate knowledge base to keep in sync.

## Features

- **AI Assistant** — chat modal backed by an LLM on Groq, with responses rendered as Markdown (tables, lists, links).
- **Page-grounded answers** — the assistant's context is scraped from the rendered sections at question time.
- **Secure by design** — the LLM API key lives only on the server; the browser never sees it.
- **Sections** — Hero, About, Education, Experience, Projects, Skills, Contact.
- **Polished UI** — dark glassmorphism styling, animated background, scroll-driven animations with Framer Motion, smooth-scroll navigation.
- **Responsive** — built mobile-first with Tailwind CSS.
- **Zero database** — all content is in React components; the only backend is one stateless API route.

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 14 (App Router), React 18 |
| Language | TypeScript |
| Styling | Tailwind CSS 3, PostCSS, Autoprefixer |
| Animation | Framer Motion 11 |
| AI | Groq Chat Completions API (`openai/gpt-oss-20b`) |
| Markdown | `react-markdown` + `remark-gfm` |
| Font | Bricolage Grotesque (`next/font`) |
| Hosting | Vercel |

## Architecture

### System overview

```mermaid
flowchart LR
    subgraph Browser["Browser (Client)"]
        UI["Page sections<br/>Hero · About · Education · Experience<br/>Projects · Skills · Contact"]
        AI["AIAssistant.tsx<br/>chat modal + Markdown renderer"]
        UI -- "innerText of each section" --> AI
    end

    subgraph Server["Next.js on Vercel (Server)"]
        API["POST /api/chat<br/>route.ts"]
        ENV[("GROQ_API_KEY<br/>server env var")]
        ENV -.-> API
    end

    LLM["Groq API<br/>openai/gpt-oss-20b"]

    AI -- "{ message, context }" --> API
    API -- "system prompt + context + question<br/>Bearer token" --> LLM
    LLM -- "completion" --> API
    API -- "{ content }" --> AI
```

### AI assistant request flow

```mermaid
sequenceDiagram
    actor V as Visitor
    participant C as AIAssistant (client)
    participant R as /api/chat (server)
    participant G as Groq API

    V->>C: Types a question
    C->>C: Read innerText of #home, #about, #education,<br/>#experience, #projects, #skills, #contact
    C->>R: POST { message, context }
    R->>R: Validate GROQ_API_KEY is set
    R->>R: Build system prompt = persona + facts + page context
    R->>G: POST /openai/v1/chat/completions
    G-->>R: choices[0].message.content
    R-->>C: { content }
    C->>C: Render Markdown reply
    C-->>V: Answer
```

### How it fits together

1. **Single-page composition.** [`src/app/page.tsx`](src/app/page.tsx) stacks the section components in order and mounts `AIAssistant` last, so it floats above everything. Each section has an `id` used by the navbar for smooth scrolling and by the assistant for context.
2. **Context by DOM, not by database.** When a question is sent, `getWebsiteContext()` in [`AIAssistant.tsx`](src/components/AIAssistant.tsx) reads `innerText` from each section and sends it along with the question. Edit a section and the assistant knows immediately.
3. **Server-side proxy.** The browser only ever talks to `/api/chat`. The route handler in [`src/app/api/chat/route.ts`](src/app/api/chat/route.ts) attaches the secret key, adds a fixed system prompt (who I am, tone, formatting rules, what to do when information is missing) and forwards the request to Groq.
4. **Stateless by design.** The API route stores nothing and keeps no session. Each request is independent, which suits serverless hosting.
5. **Graceful errors.** Missing key, upstream failure and empty responses each return a clear JSON error, which the chat UI shows to the visitor instead of failing silently.
6. **Reasoning-model headroom.** The configured model spends part of its token budget on internal reasoning before the visible answer, so `max_tokens` is set to 2048 to avoid truncated replies.

### Component map

```mermaid
flowchart TD
    L["layout.tsx<br/>fonts · metadata · AnimatedBackground"] --> P["page.tsx"]
    P --> N[Navbar]
    P --> H[Hero]
    P --> A[About]
    P --> E[Education]
    P --> X[Experience]
    P --> PR[Projects]
    P --> S[Skills]
    P --> CO[Contact]
    P --> F[Footer]
    P --> AS["AIAssistant<br/>→ POST /api/chat"]
    N -. "smoothScroll()" .-> U["utils/scroll.ts"]
```

## Project Structure

```
.
├── public/
│   └── screenshots/            # Project screenshots and company logos
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── chat/
│   │   │       └── route.ts    # Server route: proxies chat requests to Groq
│   │   ├── globals.css         # Global styles and glassmorphism utilities
│   │   ├── layout.tsx          # Root layout, font, metadata, background
│   │   └── page.tsx            # Composes all sections + AI assistant
│   ├── components/
│   │   ├── AIAssistant.tsx     # Chat modal, context scraping, Markdown render
│   │   ├── AnimatedBackground.tsx
│   │   ├── Navbar.tsx
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Education.tsx
│   │   ├── Experience.tsx
│   │   ├── Projects.tsx
│   │   ├── Skills.tsx
│   │   ├── Contact.tsx
│   │   └── Footer.tsx
│   └── utils/
│       └── scroll.ts           # Offset-aware smooth scrolling
├── .env.example                # Required environment variables
├── DEPLOYMENT.md               # Vercel deployment guide
├── next.config.js
├── tailwind.config.js
└── tsconfig.json
```

## Getting Started

### Prerequisites

- Node.js 18.17 or later
- A free [Groq API key](https://console.groq.com/keys)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/vipulpawar9898/Portfolio.git
cd Portfolio

# 2. Install dependencies
npm install

# 3. Configure environment variables
cp .env.example .env.local
# then edit .env.local and set GROQ_API_KEY

# 4. Start the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Environment variables

| Variable | Required | Description |
|---|---|---|
| `GROQ_API_KEY` | Yes | Groq API key used by `/api/chat`. Server-side only — never prefix it with `NEXT_PUBLIC_`. |

`.env*` files are git-ignored (only `.env.example` is tracked), so your key is never committed.

### Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Create an optimized production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |

## Deployment

The project is deployed on [Vercel](https://vercel.com).

1. Import the repository in Vercel (the **Next.js** preset is detected automatically; leave build settings at their defaults).
2. Under **Environment Variables**, add `GROQ_API_KEY` with your key.
3. Deploy.

If you add the variable after the first deploy, redeploy so the new value is picked up. See [DEPLOYMENT.md](DEPLOYMENT.md) for details.

## Customizing

- **Content** — edit the section components in `src/components/`; the assistant picks changes up automatically.
- **Assistant persona and facts** — edit `SYSTEM_PROMPT` in `src/app/api/chat/route.ts`.
- **Model** — change the `model` field in the same file; any chat model available to your Groq account works.
- **Theme** — adjust Tailwind classes and the utilities in `src/app/globals.css`.

## Security Notes

- The API key is read from `process.env` inside the server route only and is never sent to the client.
- Visitor messages are forwarded to Groq to generate a reply; nothing is stored by this app.
- Consider adding rate limiting to `/api/chat` if the site gets heavy traffic, since each message uses your Groq quota.

## Contact

- **Email:** vipulpawar81077@gmail.com
- **LinkedIn:** [vipul-pawar-1104vip](https://www.linkedin.com/in/vipul-pawar-1104vip/)
- **LeetCode:** [vipulpawar1104](https://leetcode.com/u/vipulpawar1104/)
