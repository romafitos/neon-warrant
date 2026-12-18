// renderScreens.js - title, mode select, contract select, reward, results.
import { escapeHtml, cardFaceHtml, ladderHtml } from "./renderCards.js";
import { MODES, dangerPips } from "./dataContracts.js";
import { CARDS } from "./dataCards.js";
import { BOSSES } from "./dataBosses.js";
import { CONTRACTS } from "./dataContracts.js";
import { RELICS, EVENTS } from "./dataRelics.js";
import { ACHIEVEMENTS } from "./dataAchievements.js";
import { COMBOS } from "./comboRules.js";
import { contractProgress, finalGrade } from "./progression.js";
import { achievementStripHtml } from "./dataAchievements.js";
import { ledgerLine } from "./saveScore.js";

export function countStripHtml() {
  const chips = [
    [`${CARDS.length}`, "codex cards"],
    [`${BOSSES.length}`, "rival hunters"],
    [`${CONTRACTS.length}`, "contracts"],
    [`${RELICS.length}`, "relics"],
    [`${COMBOS.length}`, "combo chains"],
    [`${MODES.length}`, "modes"],
    [`${ACHIEVEMENTS.length}`, "medals"],
    [`${EVENTS.length}`, "rooftop events"],
  ];
  return `<div class="count-strip">` + chips.map(
    ([count, label]) => `<span class="count-chip"><b>${count}</b> ${label}</span>`,
  ).join("") + `</div>`;
}

export function titleScreenHtml() {
  return `<div class="screen">`
    + `<div class="hero-bg" style="background-image:url('assets/hero.jpg')"></div>`
    + `<div class="hero-shade"></div>`
    + `<div class="title-layout">`
    + `<div class="kicker">🤖 Robot bounty hunter · Neon Jakarta · Card duels</div>`
    + `<h1 class="game-title">NEON<br><span class="warrant">WARRANT</span></h1>`
    + `<p class="tagline">Every boss has a price on its chrome head. Play your hand, `
    + `stack combos, then <b>bank the bounty</b> — or <b>push the multiplier</b> and dare the bust.</p>`
    + countStripHtml()
    + `<div class="codex-formula">🎴 ${CARDS.length} cards = 12 archetypes `
    + `× 8 suit-modifiers × 4 rarities — every printing plays different</div>`
    + `<div class="title-actions">`
    + `<button class="big-btn" data-action="to-modes">▶ START THE HUNT</button>`
    + `<button class="ghost-btn" data-action="quick-start">⚡ QUICK DUEL</button>`
    + `<button class="ghost-btn" data-action="to-guide">📖 HOW TO HUNT</button>`
    + `<button class="ghost-btn" data-action="to-vault">🎴 CARD CODEX (${CARDS.length})</button>`
    + `</div>`
    + `<div class="how-grid">`
    + `<div class="how-card"><h3><span class="shape">⚡♥◆♠</span>4 SUITS, 4 JOBS</h3>`
    + `<p>VOLT bursts, BLOOD heals, CHIP pays, GHOST shields. Colour <b>and</b> shape, never text alone.</p></div>`
    + `<div class="how-card"><h3><span class="shape">👁️</span>READ THE INTENT</h3>`
    + `<p>Boss telegraphs ATTACK, CHARGE, DRAIN or JAM. Matching suit counters it — green glow shows how.</p></div>`
    + `<div class="how-card"><h3><span class="shape">🎰</span>BANK OR BUST</h3>`
    + `<p>Combos raise the multiplier. BANK to lock pending × multiplier, PUSH to grow it and risk a bust.</p></div>`
    + `</div>`
    + `<div class="title-foot"><div class="keys-hint">Mouse or keys: <b>1–6</b> play card · <b>B</b> bank · <b>P</b> push · <b>E</b> end turn</div>`
    + `<div class="keys-hint">Final boss: THE NEON SULTAN 👑</div></div>`
    + `</div></div>`;
}

export function modeScreenHtml() {
  const cards = MODES.map((mode, index) => (
    `<button class="mode-card" data-action="pick-mode" data-index="${index}">`
    + `<div class="mode-icon">${mode.icon}</div><h3>${mode.name}</h3>`
    + `<p>${escapeHtml(mode.blurb)}</p>`
    + `<div class="mode-rule">${escapeHtml(mode.rule)}</div></button>`
  )).join("");
  return `<div class="screen"><div class="table-bg"></div>`
    + `<div class="select-layout">`
    + `<div class="kicker">Step 1 of 2 · choose your poison</div>`
    + `<h2 class="select-title">PICK A MODE</h2>`
    + `<div class="mode-row">${cards}</div>`
    + `<div class="how-grid">`
    + `<div class="how-card"><h3>🎴 THE DECK</h3><p>You start with 20 warrant cards, five per suit, and draft stronger ones after every boss.</p></div>`
    + `<div class="how-card"><h3>🧲 RELICS</h3><p>${RELICS.length} bolt-on upgrades bend the rules: extra energy, bust insurance, a loaded multiplier.</p></div>`
    + `<div class="how-card"><h3>📜 CONTRACTS</h3><p>Next you pick one of ${CONTRACTS.length} side contracts. Finish it during the run for a fat bonus.</p></div>`
    + `</div></div></div>`;
}

export function contractScreenHtml(run) {
  const cards = run.contractOffers.map((contract, index) => (
    `<button class="contract-card" data-action="pick-contract" data-index="${index}">`
    + `<div class="district">📍 ${escapeHtml(contract.district.toUpperCase())}</div>`
    + `<h3>${escapeHtml(contract.name)}</h3>`
    + `<div class="danger-pips">${dangerPips(contract.danger)}</div>`
    + `<p>${escapeHtml(contract.text)}</p>`
    + `<div class="reward">💰 +${contract.reward} bounty on completion</div></button>`
  )).join("");
  const ladder = run.ladder.map((boss) => escapeHtml(boss.name)).join(" → ");
  return `<div class="screen"><div class="table-bg"></div>`
    + `<div class="select-layout">`
    + `<div class="kicker">Step 2 of 2 · ${escapeHtml(run.mode.name)}</div>`
    + `<h2 class="select-title">SIGN A CONTRACT</h2>`
    + `<div class="contract-row">${cards}</div>`
    + `<div class="how-card"><h3>🪜 TONIGHT'S LADDER</h3><p>${ladder}</p></div>`
    + `</div></div>`;
}

export function rewardScreenHtml(run, rewards, message) {
  const boss = run.ladder[run.stage];
  const cards = rewards.map((reward, index) => {
    if (reward.kind === "card") {
      return `<div class="reward-card"><div class="kicker">New card</div>`
        + cardFaceHtml(reward.card, {})
        + `<button class="big-btn" data-action="pick-reward" data-index="${index}">TAKE CARD</button></div>`;
    }
    if (reward.kind === "relic") {
      return `<button class="reward-card" data-action="pick-reward" data-index="${index}">`
        + `<div class="kicker">Relic</div><div class="reward-icon">${reward.relic.icon}</div>`
        + `<h3>${escapeHtml(reward.relic.name)}</h3><p>${escapeHtml(reward.relic.text)}</p>`
        + `<div class="mode-rule">BOLT IT ON</div></button>`;
    }
    return `<button class="reward-card" data-action="pick-reward" data-index="${index}">`
      + `<div class="kicker">Patch kit</div><div class="reward-icon">🩹</div>`
      + `<h3>Field Repairs</h3><p>Heal ${reward.amount} health right now.</p>`
      + `<div class="mode-rule">PATCH UP</div></button>`;
  }).join("");
  return `<div class="screen"><div class="table-bg"></div>`
    + `<div class="select-layout">`
    + `<div class="kicker">Boss down · ${escapeHtml(boss.name)} pays out</div>`
    + `<h2 class="select-title">🏆 WARRANT COLLECTED — PICK A REWARD</h2>`
    + `<p class="tagline">${escapeHtml(message)} Bounty banked so far: <b>${run.score}</b> · `
    + `Health ❤ ${run.hp}/${run.maxHp}</p>`
    + `<div class="reward-row">${cards}</div>`
    + ladderHtml(run)
    + `</div></div>`;
}

function resultStatsHtml(run) {
  const stats = run.stats;
  const rows = [
    ["💰 FINAL BOUNTY", run.score],
    ["🏆 BOSSES DOWN", `${stats.battlesWon}/${run.ladder.length}`],
    ["🎴 CARDS PLAYED", stats.cardsPlayed],
    ["👁️ INTENTS COUNTERED", stats.counters],
    ["🎰 PUSHES", stats.pushes],
    ["💥 BUSTS", stats.busts],
  ];
  return `<div class="result-stats">` + rows.map(
    ([label, value]) => `<div class="result-stat"><div class="stat-label">${label}</div>`
      + `<div class="stat-value">${value}</div></div>`,
  ).join("") + `</div>`;
}

export function resultScreenHtml(run) {
  const grade = finalGrade(run);
  const progress = contractProgress(run);
  const contractLine = run.contract
    ? `📜 ${escapeHtml(run.contract.name)}: ${progress.value}/${progress.target}`
      + (run.contractDone ? ` ✓ +${run.contractPaid} paid` : " — unfinished")
    : "";
  if (run.victory) {
    return `<div class="screen">`
      + `<div class="hero-bg" style="background-image:url('assets/hero.jpg')"></div>`
      + `<div class="hero-shade"></div>`
      + `<div class="result-layout">`
      + `<div class="kicker">👑 The Neon Sultan folds · grade ${grade.grade}</div>`
      + `<h2 class="result-title win">🏆 WARRANT<br>CLEARED!</h2>`
      + `<p class="result-sub">${grade.title}. Every robot boss in Jakarta now checks `
      + `under the table before sitting down. ${contractLine}</p>`
      + resultStatsHtml(run)
      + achievementStripHtml(run, escapeHtml)
      + ladderHtml(run)
      + `<button class="big-btn" data-action="restart">▶ HUNT AGAIN</button>`
      + `</div></div>`;
  }
  const boss = run.ladder[run.stage];
  return `<div class="screen">`
    + `<div class="hero-bg" style="background-image:url('assets/boss.jpg');background-position:center 22%"></div>`
    + `<div class="hero-shade"></div>`
    + `<div class="result-layout">`
    + `<div class="kicker">💀 Grade ${grade.grade} · ${grade.title}</div>`
    + `<h2 class="result-title loss">WARRANT<br>EXPIRED</h2>`
    + `<p class="result-sub">${escapeHtml(boss ? boss.name : "The boss")} keeps the rooftop tonight. `
    + `You banked <b>${run.score}</b> bounty before the rain took the rest. ${contractLine}</p>`
    + resultStatsHtml(run)
    + achievementStripHtml(run, escapeHtml)
    + ladderHtml(run)
    + `<button class="big-btn" data-action="restart">▶ TRY ANOTHER HUNT</button>`
    + `</div></div>`;
}
