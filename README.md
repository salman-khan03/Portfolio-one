# Salman Aziz Khan — Portfolio

A engineering-themed, "mission control" portfolio for a May 2027 new-grad software engineer, built with **Next.js 16 (App Router), React 19 and TypeScript**.

- **6 pages:** Home, About, Experience, Projects, Job Fit Agent and Contact, plus a 404 page.
- **AI chatbot ("Ask my AI"):** answers only from this site's data and cites sources. On Vercel it calls an LLM through a Next.js route handler (`/api/chat`). Everywhere else it uses an in-browser search engine, so it always works for free.
- **Job Fit Agent:** a recruiter pastes a job description. The agent extracts requirements, matches each one to evidence in the projects, flags gaps honestly, checks seniority and degree signals, and drafts an outreach email.
- **Terminal / command palette:** press <kbd>Ctrl</kbd>/<kbd>⌘</kbd>+<kbd>K</kbd> or <kbd>/</kbd> (try `help`, `projects`, `sudo hire salman`).
- **Projects:** thumbnails, filters, search, case-study pop-ups with deep links (`/projects#jarvis`), and buttons for code, live demo and video.
- **Scroll-driven motion (GSAP + ScrollTrigger + Lenis):** a hero name that assembles letter by letter, a pinned statement that lights up word by word, count-up stats, a pinned **horizontal project reel** (stacking cards on mobile), skill marquees that speed up and reverse with your scroll, a timeline that draws itself, and a zoom-in finale. There's also a scroll progress bar, a custom cursor and magnetic buttons.
- **An always-on 3D system scene (Three.js + React Three Fiber, custom shaders):** a neural network with data packets running along its edges. As you scroll, it morphs into a wireframe globe and then a rippling data grid. It spins faster when you scroll fast and tilts with the mouse. It falls back to a 2D starfield without WebGL, and all motion respects "reduce motion".
- **Engineering details:** a hero code editor that types out your profile in TypeScript, an architecture diagram that assembles itself on scroll with live packets, experience shown as a `git log`, and section labels that decode like a terminal.
- Live GitHub stats, per-page SEO metadata, sitemap, JSON-LD, accessible markup, a mobile layout, and reduced-motion support.
- **Quality:** strict TypeScript, Vitest unit tests (agent, chatbot, API route), a content validator, and GitHub Actions CI with a production build on every push.

**Recommended host: Vercel** (free Hobby plan). It runs Next.js natively, so the AI chatbot route works there. GitHub Pages is also set up as a free static mirror.

---

## 1. Run it on your computer

You need [Node.js](https://nodejs.org) 20 or newer.

```bash
git clone https://github.com/salman-khan03/Portfolio-one.git
cd Portfolio-one
npm install
npm run dev          # http://localhost:3000
```

| Command | What it does |
|---|---|
| `npm run dev` | local dev server with hot reload |
| `npm test` | unit tests (Vitest) |
| `npm run typecheck` | TypeScript check |
| `npm run check` | validates your content in `src/lib/data.ts` |
| `npm run build` | production build (what Vercel runs) |
| `npm run build:pages` | static build for GitHub Pages, written to `out/` |

## 2. Add your résumé (do this first)

Put your PDF here, with this exact name:

```
public/assets/resume/Salman_Aziz_Khan_Resume.pdf
```

Every "Résumé" button links to it. `npm run check` warns you while it's missing.

## 3. Deploy on Vercel (recommended, free)

1. Go to [vercel.com](https://vercel.com), click **Sign up → Continue with GitHub**, and choose the free **Hobby** plan.
2. Click **Add New… → Project**, find `Portfolio-one`, and click **Import**.
3. Vercel detects **Next.js** automatically. Leave every setting as it is and click **Deploy**.
4. About a minute later you get a URL like `portfolio-one-xyz.vercel.app`. To pick a nicer name, go to **Settings → Domains** and edit it to something like `salman-aziz-khan.vercel.app`.
5. **Turn on the AI chatbot (optional, free):**
   1. Create a free API key at [console.groq.com/keys](https://console.groq.com/keys).
   2. In Vercel, open **Project → Settings → Environment Variables** and add `LLM_API_KEY` = your key.
   3. Go to **Deployments → ⋯ → Redeploy**.

   Optional variables: `LLM_MODEL` (default `llama-3.1-8b-instant`; copy an exact id from Groq's model list) and `LLM_BASE_URL` (any OpenAI-compatible endpoint).
6. Put your final URL in `siteUrl` in `src/lib/data.ts`, then commit and push.

From then on, every `git push` to `main` redeploys automatically, and every other branch gets its own preview link.

Never commit an API key. It belongs only in Vercel's environment variables. The chat route rate-limits each visitor and falls back to in-browser answers if the key is missing or the free quota runs out.

## 4. Deploy on GitHub Pages (optional free mirror)

1. On GitHub, open the repo, go to **Settings → Pages**, and set **Source: GitHub Actions**.
2. Push to `main`. The **Deploy to GitHub Pages** workflow builds `out/` and publishes it to `https://salman-khan03.github.io/Portfolio-one/`.

On Pages the chatbot uses its in-browser engine, because GitHub Pages can't run server code.

## 5. How to update the site later

**All the content lives in one file: `src/lib/data.ts`.** Pages, the chatbot and the Job Fit Agent all read from it, and TypeScript warns you if a field is missing or misspelled.

### Add a new project (5 steps)

1. **Thumbnail:** save a screenshot (1600×900 works well) as `public/assets/projects/my-app.png`.
   No screenshot yet? Generate a engineering-themed one:
   ```bash
   npm run thumb -- my-app "My App" "One line about it" "Python,FastAPI,React"
   ```
2. **Data:** open `src/lib/data.ts`, find the `TEMPLATE` block at the bottom of `PROJECTS`, copy it **above** the comment, and fill it in:
   ```ts
   {
     id: "my-app",
     name: "My App",
     tagline: "What it does in one line",
     category: "Backend · AI",
     status: "live",                 // live | complete | in-progress | planned
     featured: true,                 // true = also shown on the home page
     year: "2027",
     thumbnail: "/assets/projects/my-app.png",
     summary: "Two sentences: what it is and who it's for.",
     problem: "The problem it solves.",
     built: ["What you built #1", "What you built #2"],
     metrics: [{ label: "p95 latency", value: "120 ms" }],
     metricsNote: "",
     tests: 42,
     stack: ["Python", "FastAPI", "React"],
     links: {
       github: "https://github.com/salman-khan03/my-app",
       demo: "https://my-app.vercel.app",
       video: "https://youtu.be/XXXXXXXXXXX",   // YouTube, Loom, or /assets/videos/demo.mp4
       caseStudy: "",
     },
   },
   ```
3. **Skills:** in `SKILLS`, add `"my-app"` to the `projects` list of each skill it proves (and add new skills if needed). The chatbot and the Job Fit Agent use these lists as evidence.
4. **Check:** run `npm run check && npm test && npm run build`.
5. **Publish:**
   ```bash
   git add -A
   git commit -m "Add My App project"
   git push
   ```
   Vercel (and GitHub Pages) redeploy by themselves within about a minute.

### Other common updates

| I want to… | Edit |
|---|---|
| Add a live demo or video to a project | that project's `links` in `src/lib/data.ts` |
| Add a job, internship or certification | `EXPERIENCE` in `src/lib/data.ts` (newest first) |
| Change my headline, email or links | `PROFILE` in `src/lib/data.ts` |
| Change the About text or "Currently" list | `ABOUT` in `src/lib/data.ts` |
| Change colors | the `:root` variables at the top of `src/app/globals.css` |
| Change the 3D scene (shapes, colors, particle count) | `src/components/motion/Galaxy.tsx` |
| Change the hero code or the architecture diagram | `src/components/home/CodeWindow.tsx`, `src/components/home/Architecture.tsx` |
| Change scroll animations | `src/components/home/*.tsx` (home sections) and `src/components/motion/Motion.tsx` (site-wide reveals) |
| Make any element animate in | add `className="reveal"` (optional `data-anim="left|right|scale|clip"`) |
| Change a page's layout | `src/app/<page>/page.tsx` |
| Teach the Job Fit Agent a new technology name | `src/lib/taxonomy.ts` |

Only put things in `data.ts` you can defend in an interview. Leave a link as `""` if it doesn't exist yet, and the button hides itself.

## Project structure

```
src/app/                  Next.js App Router pages, layout, metadata, sitemap, robots
src/app/api/chat/route.ts LLM chat endpoint (Vercel only)
src/components/           React components (header, chat widget, terminal, agent, cards, modal…)
src/components/motion/    galaxy, smooth scroll, cursor, scroll progress, reveal system
src/components/home/      the scroll-driven home page sections
src/lib/data.ts           ← all content lives here
src/lib/taxonomy.ts       skill names and aliases for reading job descriptions
src/lib/fit.ts            Job Fit Agent logic (deterministic, typed)
src/lib/retrieval.ts      chatbot engine (BM25 search over site data)
public/assets/            thumbnails, favicon, résumé
tests/                    Vitest unit tests
scripts/                  data validator, thumbnail generator, Pages build
.github/workflows/        CI and GitHub Pages deploy
```
