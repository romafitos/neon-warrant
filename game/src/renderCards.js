// renderCards.js - one card face, readable at thumbnail size: huge rank,
// huge suit shape in its suit colour, cost orb, power badge, plain text.
import { suitById } from "./dataSuits.js";

export function escapeHtml(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export function cardFaceHtml(card, options) {
  const opts = options || {};
  const suit = suitById(card.suit);
  const classes = ["card", `suit-${card.suit}`];
  if (opts.playable) classes.push("playable");
  if (opts.unplayable) classes.push("unplayable");
  if (opts.counterGlow) classes.push("counter-glow");
  const delay = opts.delayMs ? ` style="animation-delay:${opts.delayMs}ms"` : "";
  const keyBadge = opts.keyLabel ? `<span class="card-key">${opts.keyLabel}</span>` : "";
  const tag = opts.asButton ? "button" : "div";
  const dataAttr = opts.index !== undefined ? ` data-hand-index="${opts.index}"` : "";
  const label = `${card.label} of ${suit.name}, ${card.name}, cost ${card.cost}, ${card.text}`;
  return `<${tag} class="${classes.join(" ")}"${delay}${dataAttr} aria-label="${escapeHtml(label)}">`
    + `<span class="card-top"><span class="card-rank">${card.label}</span>`
    + `<span class="card-cost" title="energy cost">${card.cost}</span></span>`
    + `<span class="card-suit" title="${suit.name}">${suit.glyph}</span>`
    + `<span class="card-name">${escapeHtml(card.name)}</span>`
    + `<span class="card-effect">${escapeHtml(card.text)}</span>`
    + `<span class="card-power">⚔ ${card.power}</span>${keyBadge}`
    + `</${tag}>`;
}

export function cardBackHtml(extraClass) {
  const cls = extraClass ? `card card-back ${extraClass}` : "card card-back";
  return `<div class="${cls}" aria-label="face-down card">`
    + `<img src="assets/cardback.jpg" alt="">`
    + `</div>`;
}

export function enemyHandHtml(count) {
  let cards = "";
  for (let i = 0; i < count; i += 1) {
    cards += cardBackHtml("mini-card");
  }
  return `<div><div class="enemy-hand">${cards}</div>`
    + `<div class="enemy-hand-label">BOSS HAND · ${count} CARDS</div></div>`;
}

export function handHtml(battle, energy) {
  if (battle.hand.length === 0) {
    return `<div class="played-empty">Hand empty — end the turn to draw.</div>`;
  }
  return battle.hand.map((card, index) => cardFaceHtml(card, {
    asButton: true,
    index,
    playable: card.cost <= energy,
    unplayable: card.cost > energy,
    counterGlow: battle.intent && card.suit === battle.intent.counterSuitId,
    keyLabel: String(index + 1),
    delayMs: index * 55,
  })).join("");
}

export function playedRowHtml(battle) {
  if (battle.playedThisTurn.length === 0) {
    return `<div class="played-empty">▶ PLAY CARDS FROM YOUR HAND — COMBOS RAISE THE MULTIPLIER ◀</div>`;
  }
  return battle.playedThisTurn.map((card, index) => cardFaceHtml(card, {
    delayMs: index * 40,
  })).join("");
}

export function lifeBarHtml(current, max, side) {
  const pct = Math.max(0, Math.min(100, Math.round((current / max) * 100)));
  const low = pct <= 28 ? " low" : "";
  return `<div class="life-bar"><div class="life-fill ${side}${low}" style="width:${pct}%"></div></div>`;
}

export function energyOrbsHtml(energy, maxEnergy) {
  let orbs = "";
  for (let i = 0; i < Math.max(maxEnergy, energy); i += 1) {
    orbs += `<span class="orb${i < energy ? " full" : ""}"></span>`;
  }
  return `<div class="energy-orbs"><span class="energy-label">ENERGY</span>${orbs}`
    + `<span class="energy-label">${energy}/${maxEnergy}</span></div>`;
}

export function ladderHtml(run) {
  const dots = run.ladder.map((boss, index) => {
    let cls = "ladder-dot";
    if (index < run.stage) cls += " done";
    if (index === run.stage) cls += " now";
    const mark = index < run.stage ? "✓" : String(index + 1);
    return `<span class="${cls}" title="${escapeHtml(boss.name)}">${mark}</span>`;
  }).join("");
  return `<div class="ladder-strip">${dots}</div>`;
}
