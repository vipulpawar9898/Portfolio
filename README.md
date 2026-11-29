# Vipul Pawar — AI Engineer Portfolio

A single-page portfolio built with **Next.js 14**, **TypeScript**, **Tailwind CSS** and **Framer Motion**, with an AI assistant (powered by **Groq**) that answers questions about me using the live content of the page.

## Architecture

```mermaid
flowchart LR
    subgraph Browser
        UI["Page sections<br/>Hero · About · Education · Experience<br/>Projects · Skills · Contact"]
        AI["AIAssistant.tsx<br/>chat modal + Markdown"]
        UI -- "section text" --> AI
    end

    subgraph Server["Next.js on Vercel"]
        API["POST /api/chat"]
        ENV[("GROQ_API_KEY")]
        ENV -.-> API
    end

    AI -- "{ message, context }" --> API
    API -- "system prompt + context + question" --> LLM["Groq API<br/>openai/gpt-oss-20b"]
    LLM --> API
    API -- "{ content }" --> AI
```

1. When a question is sent, `AIAssistant` reads the text of each page section and posts it with the question to `/api/chat`.
2. The server route adds a fixed system prompt and the secret `GROQ_API_KEY`, then calls Groq.
3. The reply is returned as Markdown and rendered in the chat. The API key never reaches the browser, and nothing is stored.

## Project Structure

```
src/
├── app/
│   ├── api/chat/route.ts   # Server route: proxies chat to Groq
│   ├── layout.tsx
│   └── page.tsx            # Composes all sections + AI assistant
├── components/             # Hero, About, Education, Experience, Projects,
│                           # Skills, Contact, Navbar, Footer, AIAssistant
└── utils/scroll.ts
```

## Getting Started

```bash
git clone https://github.com/vipulpawar9898/Portfolio.git
cd Portfolio
npm install
cp .env.example .env.local   # set GROQ_API_KEY (get one at console.groq.com/keys)
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deployment

Import the repo in [Vercel](https://vercel.com/new), add the environment variable `GROQ_API_KEY`, and deploy. See [DEPLOYMENT.md](DEPLOYMENT.md).

## Contact

[vipulpawar81077@gmail.com](mailto:vipulpawar81077@gmail.com) · [LinkedIn](https://www.linkedin.com/in/vipul-pawar-1104vip/) · [LeetCode](https://leetcode.com/u/vipulpawar1104/)
