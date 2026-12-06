# Cat Race - Vercel version

## Deploy
1. Put this folder in a GitHub repo (or run `npx vercel` inside it).
2. vercel.com -> Add New Project -> import the repo -> Deploy.
3. In the project: Storage -> Create / Connect Database -> Upstash Redis (Marketplace, free plan) -> connect to this project.
   This adds KV_REST_API_URL and KV_REST_API_TOKEN (or UPSTASH_REDIS_REST_URL / _TOKEN). Both are supported.
4. Deployments -> Redeploy (so the new env vars are picked up). Done - share the URL.

Without step 3 the page still opens, but only in solo mode with bots.

## Files
index.html (game) | api/*.js (join, state, claim, reset) | cats/1.svg..1000.svg | make_cats.py
