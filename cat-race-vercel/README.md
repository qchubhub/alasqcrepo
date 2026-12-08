# Cat Race 1-1000

Players race to open buttons 1-1000. Behind every button hides a cat (shuffled every round).
A few cats are PRIZE cats (the "find these cats" list). The first player to open a prize cat wins that prize:
fireworks for the winner, a crying face for everybody else. When every prize is found, a new round starts.

## The database: cats.csv
One row per cat. Open it on GitHub (or in Excel) and edit it:

| column      | meaning |
|-------------|---------|
| number      | the cat's number (1-1000) - never changes |
| filename    | the picture file inside `public/cats/` |
| prize_rank  | EMPTY = ordinary cat. 1 = GRAND PRIZE (biggest picture), 2, 3, 4, 5 ... = smaller prizes |
| prize_name  | label shown for the prize (empty = "Grand Prize", "2nd Prize" ...) |
| notes       | anything you like |

- To change which cats must be found: clear the old `prize_rank` cells and type new ranks (1, 2, 3 ...) on other rows. Every rank must be used once.
- Do not use commas inside cells.
- You can have more than 5 prizes. Add ranks 6, 7 ... (they are shown smaller and smaller).

## Replacing a picture
The picture folder is `public/cats/`. The file name IS the cat number: `37.svg`, `37.jpg` ...
- Upload your own file named with the same number, e.g. `37.jpg`. If a `.jpg/.png/.webp/.gif` exists it is used instead of the generated `.svg`.
- Same name + same extension: just upload to overwrite it.
- Tip: square pictures, about 400x400 px and under 200 KB each, so the page stays fast.
- If you use a different name, type it in the `filename` column.

After any change, Vercel redeploys automatically and the game updates in about a minute.

## Folders
- `public/index.html` the game | `public/cats/` the 1000 pictures | `cats.csv` the database
- `api/` the server functions | `build.js` reads cats.csv and prepares the game (also creates a picture for any number that has none)
