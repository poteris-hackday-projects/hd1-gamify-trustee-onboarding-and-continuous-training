# Trustee Onboarding App

Onboarding and continuous training for charity trustees: what the law requires, what the
charity's own documents say, who decides what, and where to find help.

Live at https://hd1-gamify-trustee-onboarding-and-continuous-training.poteris.dev. Every push to
`main` deploys it (`.github/workflows/deploy.yml`).

## Screenshots

**Home:** welcome, search for an answer, and the main sections.

![Home page of the Trustee Onboarding App](docs/screenshots/home.png)

**Onboarding:** modules built around the six trustee duties, the checklist, and the Games list
with the Trustee Block Game unlocked.

![Onboarding page with modules, checklist and the Games list](docs/screenshots/onboarding-games.png)

**Trustee Block Game:** a procedure built from blocks for "The funder on our Board", and its score.
The score shown is an example.

![Trustee Block Game with a procedure built from blocks and its score](docs/screenshots/trustee-block-game.png)

## Team

| Name | Role | Contact |
| --- | --- | --- |
| Fernanda Munhoz ([@fmunhoz19](https://github.com/fmunhoz19)) | Trustee onboarding content and scenarios | nanda.munhoz@proton.me |
| Vicky Feng | UX Designer | vickywfeng@gmail.com |
| William Wong ([@WWStoryMode](https://github.com/WWStoryMode)) | Game Designer | William@intostorymode.com |

- **Fernanda** wrote the Trustee Onboarding Pack and the onboarding app's content: modules,
  checklist, Handbook and Resources. She also wrote the conflict of interest scenarios and model
  answers that both games use.
- **Vicky** is the UX designer: how trustees move through the app and the games.
- **William** designed the games: the Trustee Block Game, the Games section and how games
  unlock. He also set up the repo, the home page and deploys.

## Design progress

Built at the hack day on 4 December 2026.

1. **Starting point.** The hack day starter app (now in `archive/`).
2. **Onboarding content** (#1). A Trustee Onboarding Pack: what UK charity law asks of trustees,
   who decides what, a "where does it live?" self-check, working principles, scenarios to think
   through and an outline of the Board charter.
3. **The app as the home page** (#2, #3). The Pack became the Trustee Onboarding App, served at `/`.
4. **A fuller app** (#4, #10). A Handbook tab, a Resources tab, a checklist (WhatsApp group,
   Trustee email, calendar invites, the modules, your profile) and Profile settings. Then a new
   Home page (search for an answer, Explore tiles, How we work), an Onboarding page with modules
   built around the Charity Commission's six trustee duties (CC3a), and Admin editing of slides
   and the logo.
5. **From scenarios to games.** The scenarios frame each hard moment in two parts: what's
   *already set* (the law and our documents) and what's *ours to decide* as a Board. We looked
   at indie games that share mechanics with each scenario and duty (for example Papers, Please
   for following a rulebook, The Quiet Year for disagreeing well, and Keep Talking and Nobody
   Explodes for acting under time pressure). They were too complex to copy in a day, so we chose
   one simple mechanic: writing a procedure from snap-together blocks, like Scratch.
6. **Conflict of Interest game: Fill the gaps** (#5). The first playable scenario, with two cases:
   the funder on our Board (a loyalty conflict) and the half-price printer (a financial conflict).
   Trustees choose words to fill gaps in the right response.
7. **Trustee Block Game** (#6). The same scenarios as Scratch-style blocks: When, Do, Decide and
   Record, plus free-text "Ours" blocks, with dropdowns and blanks. A quick check runs in the
   browser, then an LLM scores the procedure against CC3a, CC3 and CC29. It uses the app's riso
   colour palette.
8. **Games in the app** (#7, #8, #9). The Block Game sits on the last page of Module 4, and a Games
   list unlocks a game once it's been played or its module is finished.

Still open:

- AI scoring needs `OPENROUTER_API_KEY` on the project page. Without it, the Block Game shows
  only the quick check. Set `SCORER_MODEL` to one fixed model so scores are consistent.
- Progress, including game unlocks, is saved in each visitor's own browser, because there are no
  sign-ins.
- Fill the gaps isn't on the Games list yet. Add it to `GAMES` in
  `src/lib/trustee-onboarding-app.html`.

## Structure


- `src/lib/trustee-onboarding-app.html` — the app's page: one self-contained HTML file.
- `src/routes/+server.ts` — serves that page at `/`.
- `src/routes/trustee-block-game/` — the Trustee Block Game at `/trustee-block-game`: trustees
  snap Scratch-style blocks together to write the Board's response to a scenario, and an LLM
  scores it against the Charity Commission's six duties (CC3a), CC3 and CC29 (`score/` is the
  scoring endpoint). Page: `src/lib/trustee-block-game.html`. Scenarios, blocks and model
  answers: `src/lib/trustee-block-game/scenarios.ts` — edit that file to add a scenario. Set
  `SCORER_MODEL` to a fast, cheap OpenRouter model for scoring (unset: `OPENROUTER_MODEL`).
- `src/routes/conflict-of-interest-game/` — the Conflict of Interest game (Fill the gaps) at
  `/conflict-of-interest-game`. Page: `src/lib/conflict-of-interest-game.html`.
- `src/routes/trustee-onboarding-pack/` — redirects the old `/trustee-onboarding-pack/` address to `/`.
- `src/lib/server/llm.ts`, `src/env.ts` — LLM call and settings, ready for future features.
- `reference/` — URLs and references for the project.
- `archive/` — the hack day starter's demo page and original README.

Built with [SvelteKit](https://svelte.dev/docs/kit) on
[Cloudflare Workers](https://developers.cloudflare.com/workers/). The app has its own database
(`DB`), file bucket (`BUCKET`) and email address (`EMAIL`), set in `wrangler.jsonc`.

## Run it on your laptop

You need Node 22.12 or newer and pnpm (`npm i -g pnpm`).

```sh
pnpm install
pnpm dev        # http://localhost:5173
pnpm preview    # builds and runs it like Cloudflare does, at http://localhost:8787
```

For the LLM key and other secrets, paste the block from your project's page in the hack day app
(Environment) into `.env.development.local`. That file is git-ignored.

## Working together

Anyone in the project can push branches and open pull requests. Only people with full access
can change `main`, by pushing to it or merging a pull request: a rule on the repo enforces
that. Code on `main` deploys straight away, so read a pull request before you merge it.

Plain settings (not secret) are in `wrangler.jsonc` (`"vars"`). Secrets go on your project's page
in the hack day app, not in this repo: it's public.
