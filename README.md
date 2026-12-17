# Salman Aziz Khan — Portfolio

A space-themed, "mission control" portfolio for a May 2027 new-grad software engineer, with:

- **6 pages:** Home, About, Experience, Projects, Job Fit Agent, Contact (plus a 404 page)
- **AI chatbot ("Ask my AI"):** answers only from this site's data and cites sources. It runs in the browser for free on any host, and upgrades to a real LLM on Vercel if you add a free API key.
- **Job Fit Agent:** a recruiter pastes a job description. The agent extracts requirements, matches each one to evidence in the projects, flags gaps honestly, checks seniority and degree signals, and drafts an outreach email.
- **Terminal / command palette:** press <kbd>Ctrl</kbd>/<kbd>⌘</kbd>+<kbd>K</kbd> or <kbd>/</kbd> (try `help`, `projects`, `sudo hire salman`).
- **Projects:** thumbnails, filters, search, case-study pop-ups, and buttons for code, live demo and video.
- Animated starfield, live GitHub stats, SEO and social-share tags, accessible markup, a mobile layout, and reduced-motion support.
- **Quality:** zero dependencies, 14 unit tests, a data validator, and GitHub Actions CI on every push.

Live site: https://salman-khan03.github.io/Portfolio-one/

---

## 1. Run it on your computer

You need [Node.js](https://nodejs.org) 18 or newer (only for the dev server and tests).

```bash
git clone https://github.com/salman-khan03/Portfolio-one.git
cd Portfolio-one
npm run dev          # opens http://localhost:3000
```

Double-clicking `index.html` **won't work**, because browsers block JavaScript modules on `file://`. Always use `npm run dev`, or `python -m http.server`.

## 2. Add your résumé (required, do this first)

Put your PDF here, with this exact name:

```
assets/resume/Salman_Aziz_Khan_Resume.pdf
```

Every "Résumé" button links to it. `npm run check` warns you while it's missing.

## 3. Deploy on GitHub Pages (free)

1. Push the code to GitHub (`git push`).
2. On GitHub, open the repo, then **Settings → Pages**.
3. Under **Build and deployment**, set **Source: Deploy from a branch**, then **Branch: `main`**, folder **`/ (root)`**, and click **Save**.
4. Wait 1–2 minutes. Your site is live at **https://salman-khan03.github.io/Portfolio-one/**

Every later `git push` to `main` redeploys automatically.

> Want the shorter URL `https://salman-khan03.github.io/`? Create a repo named exactly `salman-khan03.github.io`, push this code there, and update `siteUrl` in `js/data.js` and the URLs in `robots.txt` and `sitemap.xml`.

On GitHub Pages the chatbot uses its built-in, in-browser engine, which needs no key and costs nothing.

## 4. Deploy on Vercel (free, and turns on the LLM chatbot)

1. Go to [vercel.com](https://vercel.com), sign in with GitHub, click **Add New → Project**, and import `Portfolio-one`.
2. Framework preset: **Other**. Leave the build command and output directory empty, then click **Deploy**.
3. *(Optional, upgrades the chatbot to a real LLM):* get a free API key at [console.groq.com/keys](https://console.groq.com/keys). In Vercel, open **Project → Settings → Environment Variables** and add:

   | Name | Value |
   |---|---|
   | `LLM_API_KEY` | your Groq key |
   | `LLM_MODEL` | *(optional)* a model id from Groq's model list; the default is `llama-3.1-8b-instant` |
   | `LLM_BASE_URL` | *(optional)* any OpenAI-compatible endpoint; the default is Groq |

   Then **Deployments → ⋯ → Redeploy**.

Every `git push` redeploys Vercel too. You can run both hosts at once.

Never put an API key in the code. It belongs only in Vercel's environment variables. The chatbot rate-limits each visitor and falls back to the in-browser engine if the key is missing or the free quota runs out.

## 5. How to update the site later

**Everything lives in one file: `js/data.js`.** Pages, the chatbot and the Job Fit Agent all read from it.

### Add a new project (5 steps)

1. **Thumbnail:** take a screenshot of your app (1600×900 works well) and save it as `assets/projects/my-app.png`.
   No screenshot yet? Generate a space-themed one:
   ```bash
   node scripts/make-thumb.mjs my-app "My App" "One line about it" "Python,FastAPI,React"
   ```
2. **Data:** open `js/data.js`, find the `TEMPLATE` block at the bottom of `PROJECTS`, copy it **above** the comment, and fill it in:
   ```js
   {
     id: "my-app",
     name: "My App",
     tagline: "What it does in one line",
     category: "Backend · AI",
     status: "live",                // live | complete | in-progress | planned
     featured: true,                // true = also shown on the home page
     year: "2027",
     thumbnail: "assets/projects/my-app.png",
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
       video: "https://youtu.be/XXXXXXXXXXX",   // YouTube, Loom, or assets/videos/demo.mp4
       caseStudy: ""
     }
   },
   ```
3. **Skills:** in `SKILLS`, add `"my-app"` to the `projects` list of each skill it proves (and add new skills if needed). This is what the chatbot and the Job Fit Agent use as evidence.
4. **Check:** `npm test && npm run check` catches typos, missing thumbnails and bad links.
5. **Publish:**
   ```bash
   git add -A
   git commit -m "Add My App project"
   git push
   ```
   GitHub Pages and Vercel redeploy by themselves within about a minute.

### Other common updates

| I want to… | Edit |
|---|---|
| Add a live demo or video to an existing project | that project's `links` in `js/data.js` |
| Add a job, internship or certification | `EXPERIENCE` in `js/data.js` (newest first) |
| Change my headline, email or links | `PROFILE` in `js/data.js` |
| Change the About text or "Currently" list | `ABOUT` in `js/data.js` |
| Change colors | the `:root` variables at the top of `css/style.css` |
| Teach the Job Fit Agent a new technology name | `js/lib/taxonomy.js` |

Only put things in `data.js` you can defend in an interview. Leave a link as `""` if it doesn't exist yet, and the button hides itself.

## Project structure

```
index.html … contact.html, 404.html   page shells (content is rendered from data.js)
css/style.css                         the whole design system
js/data.js                            ← all content lives here
js/lib/taxonomy.js                    skill names and aliases used to read job descriptions
js/lib/fit.js                         Job Fit Agent logic (deterministic)
js/lib/retrieval.js                   chatbot engine (BM25 search over site data)
js/ui/*.js                            layout, starfield, chat widget, terminal
js/pages.js                           page renderers
api/chat.js                           Vercel function: optional LLM answers
scripts/check.mjs                     validates data.js (runs in CI)
scripts/make-thumb.mjs                generates SVG thumbnails
tests/                                unit tests (node --test)
.github/workflows/ci.yml              runs tests and the data check on every push
```

## Tech

HTML, CSS and modern JavaScript (ES modules) with no framework and no build step, so it deploys anywhere for free. There's one serverless function for the optional LLM, plus Node's built-in test runner and GitHub Actions.
