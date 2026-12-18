// renderTable.js - the battle table: HUD, boss, intent, played cards,
// combo banner, player life, hand and the bank / push / end actions.
import {
  escapeHtml, enemyHandHtml, handHtml, playedRowHtml,
  lifeBarHtml, energyOrbsHtml, ladderHtml,
} from "./renderCards.js";
import { bankValue, riskLabel, pushAdvice } from "./riskBank.js";
import { COMBOS, comboById, comboHints } from "./comboRules.js";
import { cardsOfSuit } from "./dataCards.js";
import { contractProgress } from "./progression.js";
import { coachHtml } from "./tutorialCoach.js";

function hudHtml(run, battle) {
  const pot = battle.pot;
  return `<div class="hud-top">`
    + `<div class="hud-brand"><div class="brand-name">NEON <span>WARRANT</span></div>`
    + `<div class="brand-sub">${escapeHtml(run.mode.name)} · BOSS ${run.stage + 1}/${run.ladder.length} · TURN ${battle.turn}</div></div>`
    + `<div class="hud-stat gold"><div class="stat-label">💰 BOUNTY BANKED</div><div class="stat-value">${run.score}</div></div>`
    + `<div class="hud-stat pending"><div class="stat-label">🎴 PENDING POT</div><div class="stat-value">${pot.pending}</div></div>`
    + `<div class="hud-stat mult"><div class="stat-label">✖ MULTIPLIER</div><div class="stat-value">x${pot.multiplier}</div></div>`
    + `<div class="hud-stat gold"><div class="stat-label">🏦 BANK PAYS</div><div class="stat-value">${bankValue(pot)}</div></div>`
    + `</div>`;
}

function enemyZoneHtml(run, battle) {
  const boss = battle.boss;
  const intent = battle.intent;
  const enemyCards = 3 + (battle.turn % 3);
  const threatPool = cardsOfSuit(boss.weakness);
  const telegraph = threatPool[(battle.turn * 3 + run.stage) % threatPool.length];
  return `<div class="enemy-zone">`
    + `<img class="boss-portrait" src="assets/boss.jpg" alt="${escapeHtml(boss.name)}">`
    + `<div class="boss-info">`
    + `<div class="boss-name">${escapeHtml(boss.name)}${battle.enraged ? " 🔥" : ""}</div>`
    + `<div class="boss-title">${escapeHtml(boss.title)} · ${escapeHtml(boss.district)} · bounty ${boss.bounty}</div>`
    + `<div class="boss-life-row">${lifeBarHtml(battle.bossHp, battle.bossMaxHp, "enemy")}`
    + `<div class="boss-hp">❤ ${battle.bossHp}/${battle.bossMaxHp}</div></div>`
    + `<div class="intent-box"><div class="intent-icon">${intent.icon}</div><div>`
    + `<div class="intent-main">NEXT: ${intent.verb} — ${escapeHtml(intent.text)}</div>`
    + `<div class="intent-counter">Counter: ${escapeHtml(intent.counterText)}</div>`
    + `</div></div></div>`
    + enemyHandHtml(enemyCards, telegraph)
    + `</div>`;
}

function comboStripHtml(battle) {
  // The whole combo ladder in one strip: fired combos light up gold, the
  // rest stay dim, so the depth of the system is visible at a glance.
  const chips = COMBOS.map((combo) => {
    const fired = battle.announcedCombos.includes(combo.id);
    const cls = fired ? "combo-chip fired" : "combo-chip";
    return `<span class="${cls}" title="${escapeHtml(combo.name)}: ${escapeHtml(combo.rule)}">`
      + `${combo.icon} ${combo.short}</span>`;
  }).join("");
  return `<div class="combo-strip"><span class="combo-strip-label">COMBOS</span>${chips}</div>`;
}

function firedChipsHtml(battle) {
  if (battle.announcedCombos.length === 0) return "";
  const chips = battle.announcedCombos.map((id) => {
    const combo = comboById(id);
    return `<span class="fired-chip">${combo.icon} ${combo.name} `
      + `<small>+${combo.multBonus}x</small></span>`;
  }).join("");
  return `<div class="fired-row">${chips}`
    + `<span class="fired-mult">MULTIPLIER x${battle.pot.multiplier}</span></div>`;
}

function midZoneHtml(run, battle) {
  const hints = comboHints(battle.hand, battle.playedThisTurn);
  const hintText = hints.length > 0 && battle.announcedCombos.length === 0
    ? ` · Hint: ${hints.join(", ")}`
    : "";
  return `<div class="mid-zone">`
    + comboStripHtml(battle)
    + firedChipsHtml(battle)
    + `<div class="played-row">${playedRowHtml(battle)}</div>`
    + `<div class="turn-log">${escapeHtml(battle.log)}${escapeHtml(hintText)}</div>`
    + coachHtml(run, battle, escapeHtml)
    + `</div>`;
}

function playerZoneHtml(run, battle) {
  const pot = battle.pot;
  const progress = contractProgress(run);
  const contractLine = run.contract
    ? `📜 ${escapeHtml(run.contract.name)}: ${progress.value}/${progress.target}`
      + (progress.done ? " ✓" : "")
    : "";
  const shieldChip = battle.shield > 0
    ? `<span class="shield-chip">🛡️ SHIELD ${battle.shield}</span>` : "";
  const bankDisabled = pot.pending === 0 ? " disabled" : "";
  const pushDisabled = pot.pending === 0 ? " disabled" : "";
  return `<div class="player-zone">`
    + `<div class="player-row">`
    + `<div class="player-tag">🤖 YOU, THE <span>HUNTER</span></div>`
    + `<div class="player-life">${lifeBarHtml(run.hp, run.maxHp, "player")}`
    + `<div class="player-hp">❤ ${run.hp}/${run.maxHp}</div></div>`
    + shieldChip
    + energyOrbsHtml(battle.energy, battle.maxEnergy)
    + `</div>`
    + `<div class="hand-row">${handHtml(battle, battle.energy)}</div>`
    + `<div class="action-row">`
    + `<button class="action-btn bank" data-action="bank"${bankDisabled}>🏦 BANK ${bankValue(pot)} [B]</button>`
    + `<button class="action-btn push" data-action="push"${pushDisabled}>🎰 PUSH TO x${Math.min(run.mode.multCap, pot.multiplier + 1)} [P]</button>`
    + `<button class="action-btn end" data-action="end">⏭ END TURN [E]</button>`
    + `<div class="action-note">${escapeHtml(riskLabel(pot))}. ${escapeHtml(pushAdvice(pot, battle.intent))}<br>${contractLine}</div>`
    + ladderHtml(run)
    + `</div></div>`;
}

export function battleScreenHtml(run) {
  const battle = run.battle;
  return `<div class="screen" id="battle-screen">`
    + `<div class="table-bg"></div><div class="table-felt"></div>`
    + hudHtml(run, battle)
    + enemyZoneHtml(run, battle)
    + midZoneHtml(run, battle)
    + playerZoneHtml(run, battle)
    + `</div>`;
}
