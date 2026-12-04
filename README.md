# Trustee Onboarding App

Onboarding and continuous training for charity trustees: what the law requires, what the
charity's own documents say, who decides what, and where to find help.

Live at https://hd1-gamify-trustee-onboarding-and-continuous-training.poteris.dev. Every push to
`main` deploys it (`.github/workflows/deploy.yml`).

## Structure

- `src/lib/trustee-onboarding-app.html` — the app's page: one self-contained HTML file.
- `src/routes/+server.ts` — serves that page at `/`.
- `src/routes/trustee-block-game/` — the Trustee Block Game at `/trustee-block-game`: trustees
  snap Scratch-style blocks together to write the Board's response to a scenario, and an LLM
  scores it against the Charity Commission's six duties (CC3a), CC3 and CC29 (`score/` is the
  scoring endpoint). Page: `src/lib/trustee-block-game.html`. Scenarios, blocks and model
  answers: `src/lib/trustee-block-game/scenarios.ts` — edit that file to add a scenario. Set
  `SCORER_MODEL` to a fast, cheap OpenRouter model for scoring (unset: `OPENROUTER_MODEL`).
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
