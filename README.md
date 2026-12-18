# Afzal Sulemani — Portfolio

Personal portfolio built with Next.js 15, TypeScript, Tailwind CSS v4, and shadcn/ui. Structure is adapted from the open-source (MIT) `sleek-portfolio` by ramxcodes; all content is original.

## Where content lives
- `src/config/*`: hero, about, expertise, philosophy, experience, projects, nav, footer, SEO (`Meta.tsx`).
- `src/data/projects/*.mdx`: case studies (Context, Problem, Architecture, Implementation, Tradeoffs, Results, Lessons).
- `src/data/blog/*.mdx`: writing.
- Placeholders: search for `[Add` and `your-handle`.

## Run
```bash
npm install
cp .env.example .env.local   # optional: Telegram (contact form) and Gemini (chat assistant) keys
npm run dev
```
Put `resume.pdf` in `public/` for the résumé page.
