# Vipul Pawar | Portfolio

Personal portfolio of Vipul Pawar, AI Engineer. Live: https://portfolio-main-mu-mauve.vercel.app

Built with Next.js and [Once UI](https://once-ui.com), based on the
[Magic Portfolio](https://github.com/once-ui-system/magic-portfolio) template
(CC BY-NC 4.0). Changes from the template: content replaced, blog and gallery
disabled, an achievements section, project ordering and an AI assistant chat added.

## Run locally

```
npm install
cp .env.example .env   # add GROQ_API_KEY for the assistant
npm run dev
```

## Where things live

| What | File |
|---|---|
| Text, experience, skills, links | `src/resources/content.tsx` |
| Theme, enabled pages, site URL | `src/resources/once-ui.config.ts` |
| Projects (one page each) | `src/app/work/projects/*.mdx` |
| Project cover images | `public/images/projects/` |
| Avatar / share image | `public/images/avatar.jpg`, `public/images/og/home.jpg` |
| Resume | `public/resume.pdf` |
| AI assistant | `src/components/assistant/`, `src/app/api/chat/route.ts` |

## License

Template code: [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/) by Once UI
(see `LICENSE`). Attribution is kept in the site footer.
