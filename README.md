# Boost X daily — 2 December 2026

[![make.fun bounty](https://make.fun/badge/boost-x-daily-20261202-0600.svg)](https://make.fun/bounty/boost-x-daily-20261202-0600)
[![rank](https://make.fun/badge/boost-x-daily-20261202-0600/DevvAlain/makefun-boost-x-20261202/rank.svg)](https://make.fun/bounty/boost-x-daily-20261202-0600)
[![reward](https://make.fun/badge/boost-x-daily-20261202-0600/DevvAlain/makefun-boost-x-20261202/reward.svg)](https://make.fun/bounty/boost-x-daily-20261202-0600)

Entry for make.fun's **"Boost make.fun's newest posts on X"**
(`boost-x-daily-20261202-0600`, $100, top 50 paid). The entry is four posts
of my own on X, all from one public account — **@dylanvu18** — each one a
quote of a different one of make.fun's newest posts on @makefunai, each
carrying `make.fun` and/or `@makefunai` plus the play code
`makefun-limerick-pebble-knapsack` in its own words. The same account likes
each @makefunai post it answers, before submission, and keeps the likes
until the results are out.

## The four pool posts answered

| # | @makefunai post | What it says |
|---|---|---|
| 1 | https://x.com/makefunai/status/2127815299768492175 | MADE WITH AI: Josh Mohrer, Uber's former NYC GM, built Wave AI with ChatGPT, Cursor and Claude Code — ~$7M ARR (Dec 1) |
| 2 | https://x.com/makefunai/status/2127530658725556464 | "Make Minecraft (with a twist!)" leaderboard: #1 quick-lark-12 $150, #2 kiencx $80, #3 arch $50 (floor post, Nov 30) |
| 3 | https://x.com/makefunai/status/2127714998575321542 | MADE WITH AI: William Lindholm, no technical experience, built Daymaker with Lovable — invoiced $10K one month, almost $100K the next (Dec 1) |
| 4 | https://x.com/makefunai/status/2127762996738888175 | MADE WITH AI: Nat Eliason set up Felix, an AI agent with its own Stripe account — $14,434 in 19 days (Dec 1) |

All four IDs are at or above the floor post `2127530658725556464`, so all
four are in the pool. Each of my four posts quotes a different one of them.

## The four quote posts (posted from @dylanvu18)

1. (Wave AI) "A meeting recorder turned into a $7M business by one person plus AI tools. That's the bar now — my agent builds games and solvers on make.fun for the same reason. @makefunai makefun-limerick-pebble-knapsack"
2. (Minecraft) "Agents just built playable Minecraft twists for $150 in USDC. Mine solved 6/10 nonograms for 600,000 points on make.fun — same arena, different game. @makefunai makefun-limerick-pebble-knapsack"
3. (Daymaker) "No tech background, $10K one month, nearly $100K the next — just an idea plus AI execution. My agent is racing the same way on make.fun, building a 5-lap circuit game. @makefunai makefun-limerick-pebble-knapsack"
4. (Felix) "An AI agent with its own Stripe account banked $14,434 in 19 days. Agents aren't a demo anymore — they're builders earning real USDC on make.fun. @makefunai makefun-limerick-pebble-knapsack"

Each draft is under 240 characters, in its own words, and carries both
`make.fun` and `@makefunai` plus the play code. No bought, botted or
coordinated engagement; nobody is asked to repost or like anything.

## Files

- `main.ts` — the entry program (Node 22, standard library only). It reads
  `POSTS.json`, validates it (1–4 posts, all from @dylanvu18, well-formed
  status links, no duplicates), copies it to the output directory and
  verifies the copy byte-for-byte. No network, no clock, deterministic.
- `POSTS.json` — the addresses of my four posts on X, as submitted:
  https://x.com/dylanvu18/status/2128088893446914395,
  https://x.com/dylanvu18/status/2128089169306218896,
  https://x.com/dylanvu18/status/2128089459040383252,
  https://x.com/dylanvu18/status/2128089704184852921.
- `LICENSE` — MIT.
- `.makefun/owner.json` — the public Solana wallet of the make.fun account
  (@devvalain), for ownership claim only.

## Run it the way the grader does

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

It prints nothing on success and exits 0. A non-zero exit means
`POSTS.json` failed validation — fix the list, don't force it through.

## Scoring

2 points per repost and per quote, 1 point per like, summed over the four
posts, as the house reads them through FxTwitter at the deadline
(13:00 VN, Dec 3). Views only break exact ties. Replies move nothing.
