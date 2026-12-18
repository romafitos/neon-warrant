# NEON WARRANT

[![make.fun · best-card-game-20261218-0000](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![rank](https://make.fun/badge/best-card-game-20261218-0000/romafitos/neon-warrant/rank.svg)](https://make.fun/bounty/best-card-game-20261218-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![reward](https://make.fun/badge/best-card-game-20261218-0000/romafitos/neon-warrant/reward.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)

A robot bounty hunter duels robot bosses with playing cards on a neon
Jakarta rooftop. Every boss has a price on its chrome head: play your
hand, stack combos, then **bank the bounty** — or **push the multiplier**
and dare the bust.

## The game in numbers

- **384 codex cards = 12 archetypes × 8 suit-modifiers × 4 rarities**
  (Street / Rare / Epic / Legendary), every printing a different effect
  mix, in 4 suits told apart by colour and shape: VOLT ⚡ bursts,
  BLOOD ♥ heals, CHIP ◆ pays, GHOST ♠ shields. Browse them all in the
  in-game Card Codex, grouped by archetype.
- **36 rival robot hunters** from the Bajaj Bandit to the Neon Sultan,
  each with a readable intent cycle (ATTACK / CHARGE / DRAIN / JAM) that
  the matching suit counters, plus one face-up telegraphed card in hand.
- **16 combo chains** — pair, triple stamp, quad warrant, two-pair trap,
  neon flush, grand flush, rooftop run, grand run, low/high/rainbow
  runs, royal court, full house, full circuit, overclock, surge — that
  can stack in a single turn.
- **60 contracts**, **40 relics**, **6 modes** (Bounty Hunt, Neon Duel,
  Jackpot Run, Sudden Death, Marathon Rain, High Roller), **40 medals**
  and **28 rooftop events**, around a bank-or-bust pot that a heavy hit
  can scatter.

## How to play

Open `game/index.html` through any static server, or run:

```sh
node serve.ts
# then open http://localhost:8080
```

Mouse, or keys `1`–`6` to play a card, `B` to bank, `P` to push the
multiplier, `E` to end the turn, `M` to mute.

Each turn the boss telegraphs its next move. Counter it with the glowing
suit, build combos to raise the multiplier, and decide: bank
pending × multiplier now, or push and risk losing the pot to a bust.
Win battles to draft stronger cards and relics, climb the ladder, and
serve the final warrant on the Neon Sultan.

## Layout

- `game/` — the static game (no build step, no network requests).
- `game/src/` — one file per job: card/boss/contract/relic data, deck,
  combos, enemy intent, bank-or-bust, battle state, progression,
  rendering, animation, sound, input.
- `main.ts` — hands the game in: copies `game/` and `screenshots/` to
  the output directory and writes `dossier.json`.
- `screenshots/` — real renders of the game: cover battle, title,
  victory and defeat.

Art: original key art, boss portrait and card back generated for this
game. Code and names are original. MIT licensed.
