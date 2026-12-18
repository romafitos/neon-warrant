// renderGuide.js - the how-to-play guide and the full card vault.
import { escapeHtml, cardFaceHtml } from "./renderCards.js";
import { SUITS } from "./dataSuits.js";
import {
  CARDS, ARCHETYPES, MODIFIERS, RARITIES, cardsOfArchetype,
} from "./dataCards.js";
import { COMBOS } from "./comboRules.js";
import { INTENTS } from "./enemyIntent.js";
import { BOSSES } from "./dataBosses.js";
import { RELICS } from "./dataRelics.js";

function suitGuideHtml() {
  return SUITS.map((suit) => (
    `<div class="how-card"><h3><span class="shape" style="color:${suit.color}">${suit.glyph}</span>`
    + `${suit.name} — ${escapeHtml(suit.role)}</h3>`
    + `<p>${escapeHtml(suit.blurb)}<br><b>${escapeHtml(suit.counterText)}.</b></p></div>`
  )).join("");
}

function intentGuideHtml() {
  return Object.values(INTENTS).map((intent) => (
    `<div class="how-card"><h3><span class="shape">${intent.icon}</span>${intent.verb}</h3>`
    + `<p>The boss ${escapeHtml(intent.describe("X"))}.<br>`
    + `<b>${escapeHtml(intent.counterText)}</b></p></div>`
  )).join("");
}

function comboGuideHtml() {
  return COMBOS.map((combo) => (
    `<div class="how-card"><h3><span class="shape">${combo.icon}</span>${combo.name}</h3>`
    + `<p>${escapeHtml(combo.rule)}.<br>${escapeHtml(combo.blurb)} `
    + `<b>+${combo.multBonus} multiplier, +${combo.bountyBonus} pending.</b></p></div>`
  )).join("");
}

export function guideScreenHtml() {
  return `<div class="screen"><div class="table-bg"></div>`
    + `<div class="select-layout guide-layout">`
    + `<div class="kicker">Field manual · read it or bleed</div>`
    + `<h2 class="select-title">HOW TO HUNT</h2>`
    + `<p class="tagline">Each turn: read the boss intent, play cards with your energy, `
    + `stack combos to raise the multiplier, then BANK the pot or PUSH it one more turn. `
    + `A heavy hit through your shield busts a fat pot.</p>`
    + `<div class="how-grid">${suitGuideHtml()}</div>`
    + `<div class="how-grid">${intentGuideHtml()}</div>`
    + `<div class="how-grid">${comboGuideHtml()}</div>`
    + `<h3 class="vault-suit">👹 THE ${BOSSES.length} ROBOT BOSSES</h3>`
    + bossRosterHtml()
    + `<h3 class="vault-suit">🧲 THE ${RELICS.length} RELICS</h3>`
    + relicRosterHtml()
    + `<div class="title-actions">`
    + `<button class="big-btn" data-action="to-modes">▶ START THE HUNT</button>`
    + `<button class="ghost-btn" data-action="to-title">← TITLE</button>`
    + `<button class="ghost-btn" data-action="to-vault">🎴 CARD CODEX (${CARDS.length})</button>`
    + `</div></div></div>`;
}

function codexLegendHtml() {
  const modifiers = MODIFIERS.map((modifier) => {
    const suit = SUITS.find((entry) => entry.id === modifier.suit);
    return `<div class="how-card"><h3><span class="shape" style="color:${suit.color}">`
      + `${suit.glyph}</span>${modifier.prefix} ${suit.name}</h3>`
      + `<p>${escapeHtml(modifier.twist)}.</p></div>`;
  }).join("");
  const rarities = RARITIES.map((rarity) => (
    `<span class="count-chip"><b>${rarity.mark || "·"}</b> ${rarity.name}</span>`
  )).join("");
  return `<div class="codex-formula">🎴 ${CARDS.length} cards = `
    + `${ARCHETYPES.length} archetypes × ${MODIFIERS.length} suit-modifiers `
    + `× ${RARITIES.length} rarities — every printing plays different</div>`
    + `<div class="how-grid">${modifiers}</div>`
    + `<div class="count-strip">${rarities}</div>`;
}

export function vaultScreenHtml() {
  const sections = ARCHETYPES.map((archetype) => {
    const cards = cardsOfArchetype(archetype.id)
      .map((card) => cardFaceHtml(card, {})).join("");
    return `<h3 class="vault-suit">${archetype.label} · ${escapeHtml(archetype.name)}`
      + ` — ${escapeHtml(archetype.job)} (32 printings)</h3>`
      + `<div class="vault-grid">${cards}</div>`;
  }).join("");
  return `<div class="screen"><div class="table-bg"></div>`
    + `<div class="select-layout vault-layout">`
    + `<div class="kicker">Every warrant in the codex</div>`
    + `<h2 class="select-title">🎴 CARD CODEX — ${CARDS.length} CARDS</h2>`
    + codexLegendHtml()
    + sections
    + `<div class="title-actions">`
    + `<button class="big-btn" data-action="to-modes">▶ START THE HUNT</button>`
    + `<button class="ghost-btn" data-action="to-title">← TITLE</button>`
    + `</div></div></div>`;
}

export function bossRosterHtml() {
  const rows = BOSSES.map((boss, index) => (
    `<div class="how-card"><h3>${index + 1}. ${escapeHtml(boss.name)}</h3>`
    + `<p>${escapeHtml(boss.title)} · ${escapeHtml(boss.district)}<br>`
    + `❤ ${boss.hp} · ⚔ ${boss.attack} · 💰 ${boss.bounty}</p></div>`
  )).join("");
  return `<div class="how-grid">${rows}</div>`;
}

export function relicRosterHtml() {
  const rows = RELICS.map((relic) => (
    `<div class="how-card"><h3>${relic.icon} ${escapeHtml(relic.name)}</h3>`
    + `<p>${escapeHtml(relic.text)}</p></div>`
  )).join("");
  return `<div class="how-grid">${rows}</div>`;
}
