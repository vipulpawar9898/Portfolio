# Deployment Guide (Vercel)

## 1. Import the project

1. Go to https://vercel.com/new and import this repository.
2. Set **Application Preset** to **Next.js**. Leave the build, output and install commands at their defaults.

## 2. Add the API key

**IMPORTANT:** The AI assistant will not work without this.

1. In the project settings, open **Environment Variables**.
2. Add:
   - **Key:** `GROQ_API_KEY`
   - **Value:** your key from https://console.groq.com/keys
3. Apply it to Production (and Preview if you want).

## 3. Deploy

Click **Deploy**. If you add or change the variable after a deployment exists, redeploy so it takes effect.

## 4. Verify

Open the live site, click the AI assistant, and ask a question. If you see an error mentioning the API key, check that `GROQ_API_KEY` is set and that you redeployed after adding it.

## Local development

```bash
cp .env.example .env.local   # then set GROQ_API_KEY
npm install
npm run dev
```
