# Boost make.fun on X

Entry for make.fun bounty `boost-x-daily-20261213-2000`: four quote posts on X by @altasoln answering @makefunai posts, listed in `POSTS.json`. `main.ts` (Node 22, standard library only) copies `POSTS.json` to the output directory, as the bounty requires.

Run locally:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
