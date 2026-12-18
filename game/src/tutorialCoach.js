// tutorialCoach.js - the old hunter in your earpiece: contextual tips
// that teach intent-reading, combos and banking without a manual.
import { suitById } from "./dataSuits.js";
import { bankValue } from "./riskBank.js";

export const COACH_NAME = "OLD HUNTER RARA";

const OPENING_TIPS = [
  "Read the red intent box first, hunter. Everything else is decoration.",
  "Green-glowing cards counter the boss intent. Play one if you can.",
  "Combos raise the multiplier. Pairs are easy money.",
  "Bank before the pot gets fat enough to bust.",
];

export function coachTip(run, battle) {
  const pot = battle.pot;
  const intent = battle.intent;
  const counterCard = battle.hand.find(
    (card) => intent && card.suit === intent.counterSuitId && card.cost <= battle.energy,
  );
  if (battle.turn === 1 && battle.playedThisTurn.length === 0) {
    return OPENING_TIPS[0];
  }
  if (intent && intent.kind === "charge" && pot.pending >= 40) {
    return `A blast is charging and the pot holds ${pot.pending}. Bank ${bankValue(pot)} now, thank me later.`;
  }
  if (pot.multiplier >= 6 && pot.pending > 0) {
    return `x${pot.multiplier} multiplier! Banking pays ${bankValue(pot)}. Greed has a bust limit.`;
  }
  if (counterCard && battle.playedThisTurn.length === 0) {
    const suit = suitById(counterCard.suit);
    return `${counterCard.name} (${suit.glyph} ${suit.name}) counters the ${intent.verb}. Lead with it.`;
  }
  if (run.hp <= run.maxHp * 0.3) {
    const healCard = battle.hand.find((card) => card.heal > 0 && card.cost <= battle.energy);
    if (healCard) return `Visor cracking, hunter. ${healCard.name} heals ${healCard.heal}. Use it.`;
    return "Low health. Shield up with GHOST cards or bank for the heal.";
  }
  if (battle.bossHp <= 18) {
    return "The boss is wobbling. Finish it — leftover pot banks automatically.";
  }
  if (battle.energy === 0 && pot.pending > 0) {
    return `Out of energy. Bank ${bankValue(pot)}, push to x${pot.multiplier + 1}, or just end the turn.`;
  }
  if (pot.pending === 0 && battle.playedThisTurn.length > 0) {
    return "Pot is empty because you banked. Build it again, combos first.";
  }
  const ranks = battle.hand.map((card) => card.rank);
  const pairRank = ranks.find((rank, i) => ranks.indexOf(rank) !== i);
  if (pairRank !== undefined && battle.playedThisTurn.length === 0) {
    return `You hold a pair of ${pairRank}s. Play both for a PAIR OF WARRANTS.`;
  }
  const suitCounts = {};
  for (const card of battle.hand) suitCounts[card.suit] = (suitCounts[card.suit] || 0) + 1;
  const flushSuit = Object.keys(suitCounts).find((suit) => suitCounts[suit] >= 3);
  if (flushSuit && battle.playedThisTurn.length === 0) {
    const suit = suitById(flushSuit);
    return `Three ${suit.glyph} ${suit.name} cards: that is a NEON FLUSH waiting to happen.`;
  }
  if (battle.enraged) {
    return "The boss is enraged. Intents hit harder — counters matter double now.";
  }
  return OPENING_TIPS[battle.turn % OPENING_TIPS.length];
}

export function coachHtml(run, battle, escapeHtml) {
  return `<div class="coach-line">🎧 <b>${COACH_NAME}:</b> ${escapeHtml(coachTip(run, battle))}</div>`;
}
