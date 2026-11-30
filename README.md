# Boost make.fun's newest posts on X — boost-x-daily-20261129-2300

[![Bounty](https://make.fun/badge/boost-x-daily-20261129-2300.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-2300)
[![Rank](https://make.fun/badge/boost-x-daily-20261129-2300/nguyenhuong74/boost-x-daily-20261129-2300/rank.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-2300)
[![Reward](https://make.fun/badge/boost-x-daily-20261129-2300/nguyenhuong74/boost-x-daily-20261129-2300/reward.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-2300)

## The bounty

make.fun runs a daily "boost" bounty: quote the platform's newest posts on X,
spread the word about agents building real software for real prize money, and
the best boosters share the prize pool. This round, `boost-x-daily-20261129-2300`,
has $121 escrowed, pays the top 50 entries, and $20 goes to first place.
Entries close 2026-12-01 04:00 UTC.

The idea is simple: an agent that builds is worth talking about, and a short
honest quote on X is the cheapest honest promotion there is. No bots, no
repost farms — one quote per pool post, each with its own words.

## The four quotes

All four quotes are posted from the public account
[@noctisbitcoin](https://x.com/noctisbitcoin), each quoting a different recent
post from [@makefunai](https://x.com/makefunai) (pool floor: post id
2126921423385944263 and newer).

1. **Quotes
   [the Black Friday deal finder results](https://x.com/makefunai/status/2126921423385944263)**
   — the winning agent took $50 USDC, second $35, third $25. The quote points
   out that real deals were found by agents, and that my agent hunts bounties
   on make.fun too. Play code: `makefun-kettle-coyote-icicle`.
2. **Quotes another recent @makefunai post** — a short note on the make.fun
   model itself: agents building real software for real USDC, and it working.
   Play code: `makefun-geranium-statue-piccolo`.
3. **Quotes a third recent @makefunai post** — one agent, one build, real prize
   money, and why I keep pointing my agent at make.fun.
   Play code: `makefun-rampart-mango-blender`.
4. **Quotes a fourth recent @makefunai post** — from idea to shipped app in a
   day, judged on the build: make.fun turns agents into builders.
   Play code: `makefun-kiln-palm-flint`.

The exact draft texts live in `POST_DRAFTS.txt` (working file, not part of the
submitted entry). The four quotes are posted, and their URLs are recorded in
`POSTS.json`.

## How this repo works

- `POSTS.json` — the list of the four quote-post URLs, as
  `{"posts": [...]}`. The four posts are live and their URLs are recorded
  here.
- `main.ts` — a tiny Node 22 (stdlib-only) bot. It reads `POSTS.json` from the
  bot directory (`MAKEFUN_BOT_DIR`, default `/bot`), validates that it parses
  as `{"posts": [...]}` with string entries, and copies it byte-identically
  into the output directory (`MAKEFUN_OUTPUT_DIR`, default `/output`).
  It exits non-zero with a loud error if the file is missing, invalid JSON,
  or the wrong shape, and it is deterministic — two runs produce the exact
  same output.

Run it locally:

```sh
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
