# Daily Ascent Comparison

A free, offline score companion for people comparing two completed seven-round daily games on [Unkrillion.cc](https://unkrillion.cc/play/). Enter round scores you already have. It computes each total, remaining depth and the signed difference for every round. It does not grade clues, fetch daily answers or read game history.

## Use the browser edition
Extract the downloaded resource pack and open index.html with the adjacent scripts and stylesheet. Enter seven values per run and press Compare. Download the CSV to see which rounds account for the difference. Keep the round order identical when comparing two players on the same puzzle.

## Use the CLI
With Node.js 18 or later, install the downloaded tarball using `npm install ./unkrillion-ascent-compare-1.0.0.tgz`. Run `npx --no-install ascent-compare "0,10,15,30,60,85,100" "10,10,15,30,60,85,100"`. The printed JSON shows A at 300, B at 310, and a difference of −10. Two lines on standard input work too. Invalid inputs produce an error on stderr and exit code 2.

## Read the result
One daily point lifts the player ten metres. Remaining depth is 7000 minus ten times the score. Equal totals tie even if the players earned their points in different rounds. For example, moving a 10 from the first to the second round leaves the total unchanged. Use the seven daily rounds only; single-card practice uses a different depth scale.

## Compatible 7-round daily editions
All 7-round, 700-point daily editions on **Unkrillion.cc** use the same scoring scale (`0, 10, 15, 30, 60, 85, 100`) and work directly with this comparison tool:

- [Unkrillion — Daily Reverse Trivia](https://unkrillion.cc/) (7 daily reverse-trivia answers, 60s timer)
- [Krillion Movies](https://unkrillion.cc/krillion-movies/) (7 daily cinema rarity prompts + Reverse Movies mode)
- [Krillion Geography](https://unkrillion.cc/krillion-geography/) (7 daily world map, capital, river & border rarity prompts)
- [Krillion Sports](https://unkrillion.cc/krillion-sports/) (7 daily NBA, NFL, soccer, F1, tennis & Olympic rarity prompts)

For endless practice without a daily cap, see [Unkrillion & Krillion Unlimited](https://unkrillion.cc/unlimited-mode/), our roundup of [free games like Krillion](https://unkrillion.cc/games-like-krillion/), or the [frameless HTML5 embed widget](https://unkrillion.cc/embed-game/).

MIT covers these companion files only. No game assets, answer bank or player data are included.
