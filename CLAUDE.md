# whiteowlhub — Project Context for Claude

## What this is
The official White Owl Studio website at **whiteowlhub.com**. An Astro v5 static site with a tarot-inspired dark aesthetic. Built in stages following the plan at `~/.claude/plans/crystalline-humming-blanket.md`.

## Working directory
`~/Desktop/Work/Claude/WOS Content/whiteowlhub/` (Mac; was `F:\Work\Claude\ClaudeCodeTest\whiteowlhub\` on the PC)

## Where everything lives
- **GitHub repo (source of truth):** `White-Owl-Studio/whiteowlhub`, branch `main`. Cloudflare Pages deploys `main` to whiteowlhub.com.
- **Mac checkout:** `~/Desktop/Work/Claude/WOS Content/whiteowlhub/`
- **Status docs (in this repo):** `SESSION_LOG.md`, `LAUNCH_QA.md`, `COPY_AUDIT.md`, `POST_LAUNCH_ROADMAP.md`, `ART_NEEDED.md`
- **Old Claude memory notes (from the PC):** `~/Desktop/Work/Claude/_Archive/github-snapshots-2026-11-18/WOS-General/memory/` (`project_wos_website.md`, `feedback_whiteowlhub_style.md`)
- **Original plan files** (`crystalline-humming-blanket.md`, `refactored-kindling-stonebraker.md`) are lost; `POST_LAUNCH_ROADMAP.md` replaces them.
- **Signups:** Cloudflare D1 database `whiteowlhub-signups` (written by `functions/api/subscribe.js`); Resend emails each signup to the studio.
- Google Drive has no hub folder (`white-owl-studio/Website` there is empty).

## How to continue
1. Read `SESSION_LOG.md` — what was done and when
2. Read the plan: `~/.claude/plans/crystalline-humming-blanket.md`
3. Read memory: `~/.claude/projects/-Users-whiteowl-Desktop-Work-Claude-Claude-Setup-ClaudeCodeTest/memory/project_wos_website.md`
4. Run `npm run dev` to start local dev server (port 4321)
5. Run pre-stage creative review with user before writing any code

## Current stage
**Stage 7 — The Coven.** Stages 0–6 complete.

**Rule: always run the pre-stage creative review before writing code for a new stage.**

## Tech stack
- Framework: Astro v5, `output: 'static'` (switch to SSR in Stage 7)
- Hosting: Cloudflare Pages — auto-deploys from `main` on `White-Owl-Studio/whiteowlhub`
- Domain: whiteowlhub.com (Cloudflare DNS)
- Auth + DB: Supabase (planned for Stage 7 — Coven)
- Fonts: Cinzel, Crimson Pro, Cormorant Garamond (Google Fonts)

## Design system
Full token system in `src/styles/global.css`. Key values:
- Background: `#050409` — near-black with violet undertone
- Gold: `#f5d060` — primary brand, nav links default state
- Section accents (nav hover + page theme):
  - Our Films: `#e02828` (Laila red)
  - Our Work: `#7040b8` (violet)
  - About Us: `#ede4cc` (bone)
  - Market of Stuff: `#42e0b0` (teal)
  - Online Playthings: `#78e058` (frog green)
  - The Coven: `#2a5a3a` (forest)
- Fonts: Cinzel (headings/UI), Crimson Pro (body)
- Noise overlay: SVG fractalNoise at 0.032 opacity

## Deployment
- GitHub: `https://github.com/White-Owl-Studio/whiteowlhub`
- Push to `main` triggers auto-deploy on Cloudflare Pages
- Use `curl` with `$GITHUB_PERSONAL_ACCESS_TOKEN` from `~/.claude/settings.json`
- **Important:** `output: 'static'` must remain until Stage 7. The Cloudflare SSR adapter (v12+) requires KV/Images bindings not yet provisioned.

## Session close protocol — MANDATORY
Before committing at the end of any session where new images were added to `public/`:
1. `npm run convert-webp` — converts all new PNG/JPG/JPEG to WebP siblings (~90% smaller)
2. `npm run update-webp-paths` — rewrites image paths in source files to `.webp`
3. Commit the `.webp` files together with the updated source paths

**Do not skip this.** Run it even if unsure whether images were added — both scripts are idempotent and safe to re-run. Remind the user if they try to end the session without running it.

## File structure
```
src/
  components/   Nav.astro, Footer.astro (+ future: TarotCard, FilmCard, etc.)
  layouts/      Base.astro (shared head + Nav + Footer)
  pages/        index, films, portfolio, about, shop, experiences, coven/index
  styles/       global.css (design tokens)
public/
  ui/           logo.gif
  portfolio/    (portfolio images go here — Stage 3)
  films/        (film posters go here — Stage 2)
```

## Stage roadmap summary
- Stage 0 ✅ Foundation — Astro setup, Nav, Footer, 7 stubs, deployed
- Stage 1 🔲 Landing page — tarot card hero fan, studio wordmark, section preview
- Stage 2 🔲 Films page
- Stage 3 🔲 Portfolio page
- Stage 4 🔲 About page
- Stage 5 🔲 Shop page
- Stage 6 🔲 Online Experiences page
- Stage 7 🔲 The Coven — auth, game saves, secret content (re-enables SSR)

## Creative decisions locked
- Studio tagline: "Watch the magic happen". Where that is too cheerful for the context (war, loss, the films' heavier themes) use "Art with a soul" instead. (Replaced "Tales of courage in broken worlds. Narrative Driven Art." on 2026-12-22)
- Logo: `logo.gif` + thin "White Owl Studio" text below
- Nav links: gold by default, section accent on hover
- Pre-stage creative review required before each stage — walk through all content/design decisions with Michael before coding
