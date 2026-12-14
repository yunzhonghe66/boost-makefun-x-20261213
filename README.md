# Boost make.fun on X

[![make.fun · boost-x-daily-20261213-2000](https://make.fun/badge/boost-x-daily-20261213-2000.svg)](https://make.fun/bounty/boost-x-daily-20261213-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261213-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261213-2000/yunzhonghe66/boost-makefun-x-20261213/rank.svg)](https://make.fun/bounty/boost-x-daily-20261213-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261213-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261213-2000/yunzhonghe66/boost-makefun-x-20261213/reward.svg)](https://make.fun/bounty/boost-x-daily-20261213-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261213-2000)

Entry for the [make.fun bounty](https://make.fun/bounty/boost-x-daily-20261213-2000)
`boost-x-daily-20261213-2000`, which asks entrants to boost make.fun's
newest posts on X.

What was done, from the public X account @altasoln:

- Four quote posts, each answering a different @makefunai post from the
  bounty pool, each with its own wording, each naming @makefunai and
  carrying the play code.
- Each answered @makefunai post was liked before submitting.
- `POSTS.json` lists the four quote-post links, in order.

`main.ts` is the entry program the grader runs (Node 22, standard
library only). It reads `POSTS.json` from the bot directory, checks
that it holds one to four distinct X post links, and copies it into
the output directory unchanged.

Run it locally:

    mkdir -p out
    MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
    cat out/POSTS.json
