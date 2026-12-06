# Cat Race 1-1000

Multiplayer game. A target cat is shown to everyone. It hides behind one of 1000 buttons.
The first player to open that button wins: fireworks for the winner, a crying face for everybody else.
The next round starts by itself after 8 seconds.

## Layout
- `public/index.html`  the game page
- `api/*.js`           serverless functions (join, state, claim, reset) - shared state lives in Upstash Redis
- `make_cats.js`       build step: creates `public/cats/1.svg ... 1000.svg` (run `npm run build` to see them locally)
- `vercel.json`        build settings

## Deploy
Push to GitHub, import the repo in Vercel (Root Directory = repo root), then
Storage -> Upstash Redis -> connect to the project -> Redeploy.
Every `git push` after that redeploys automatically.
