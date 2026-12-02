# Daily Ascent Comparison

A free, offline score companion for people comparing two completed seven-round daily games on [Unkrillion.cc](https://unkrillion.cc/play/). Enter round scores you already have. It computes each total, remaining depth and the signed difference for every round. It does not grade clues, fetch daily answers or read game history.

## Use the browser edition
Extract the downloaded resource pack and open index.html with the adjacent scripts and stylesheet. Enter seven values per run and press Compare. Download the CSV to see which rounds account for the difference. Keep the round order identical when comparing two players on the same puzzle.

## Use the CLI
With Node.js 18 or later, install the downloaded tarball using `npm install ./unkrillion-ascent-compare-1.0.0.tgz`. Run `npx --no-install ascent-compare "0,10,15,30,60,85,100" "10,10,15,30,60,85,100"`. The printed JSON shows A at 300, B at 310, and a difference of −10. Two lines on standard input work too. Invalid inputs produce an error on stderr and exit code 2.

## Read the result
One daily point lifts the player ten metres. Remaining depth is 7000 minus ten times the score. Equal totals tie even if the players earned their points in different rounds. For example, moving a 10 from the first to the second round leaves the total unchanged. Use the seven daily rounds only; single-card practice uses a different depth scale.

MIT covers these companion files only. No game assets, answer bank or player data are included.
