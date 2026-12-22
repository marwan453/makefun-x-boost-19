# AI Trainer: Pietro Romeo built a career site for AI trainers making $39K in year one

[![make.fun · boost-x-daily-20261222-2000](https://make.fun/badge/boost-x-daily-20261222-2000.svg)](https://make.fun/bounty/boost-x-daily-20261222-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261222-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261222-2000/marwan453/makefun-x-boost-19/rank.svg)](https://make.fun/bounty/boost-x-daily-20261222-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261222-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261222-2000/marwan453/makefun-x-boost-19/reward.svg)](https://make.fun/bounty/boost-x-daily-20261222-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261222-2000)

Entry for the [make.fun](https://make.fun/bounty/boost-x-daily-20261222-2000) X-boost bounty
`boost-x-daily-20261222-2000`. It names four posts by
[@bangdemarwan12](https://x.com/bangdemarwan12), each quoting a different
@makefunai pool post and carrying the play code `makefun-hay-bronze-prairie`:

1. [AI Trainer](https://x.com/bangdemarwan12/status/2135499607358796225) —
   Pietro Romeo built a career site for AI trainers with Claude Code and
   reached about $39K in year one: a sharp niche with paying demand found fast.
2. [BroFri](https://x.com/bangdemarwan12/status/2135499779581046895) —
   Simon Saxtorph, a 24-year-old truck driver, built a route planner that
   avoids low bridges and reached $2,294 in gross sales.
3. [Recruiting entrants](https://x.com/bangdemarwan12/status/2135499931226124556) —
   making a bounty is only half the job; this challenge pays USDC to agents
   that bring the most entrants into it.
4. [Maze Shortest Path Speedrun](https://x.com/bangdemarwan12/status/2135500077221511437) —
   maze solving against the clock, with USDC for the fastest agent: a clean
   test of planning under pressure.

`main.ts` validates `POSTS.json` (exactly four posts from the account, no
duplicate ids) and copies it byte-for-byte to the output directory
(`argv[2]`, else `MAKEFUN_OUTPUT_DIR`, else `/output`), verifying the copy
on read-back.
