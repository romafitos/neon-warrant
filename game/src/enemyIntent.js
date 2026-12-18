// enemyIntent.js - the boss telegraphs its next move; every intent has a
// suit that counters it, so the hand is always a reading exercise.
import { suitForIntent } from "./dataSuits.js";

export const INTENTS = {
  attack: {
    kind: "attack", icon: "💥", verb: "ATTACK",
    describe: (amount) => `hits you for ${amount}`,
    counterText: "Play GHOST ♠ to slip it: damage halved.",
  },
  charge: {
    kind: "charge", icon: "🔥", verb: "CHARGE",
    describe: (amount) => `charges a ${amount}-damage blast for next turn`,
    counterText: "Play VOLT ⚡ to ground it: blast fizzles.",
  },
  drain: {
    kind: "drain", icon: "🩸", verb: "DRAIN",
    describe: (amount) => `drains ${amount} health and heals itself`,
    counterText: "Play BLOOD ♥ to refuse it: no drain, no heal.",
  },
  jam: {
    kind: "jam", icon: "📡", verb: "JAM",
    describe: (amount) => `jams your hand: -${amount} energy next turn`,
    counterText: "Play CHIP ◆ to outbid it: energy kept, bounty +15.",
  },
};

export function intentAmount(boss, kind, turn, enraged) {
  const growth = Math.floor(turn / 3);
  let amount = boss.attack + growth;
  if (kind === "charge") amount = Math.round((boss.attack + growth) * 1.7);
  if (kind === "drain") amount = Math.max(4, Math.round(boss.attack * 0.8) + growth);
  if (kind === "jam") amount = 1;
  if (enraged) amount = Math.round(amount * 1.25);
  return amount;
}

export function nextIntent(boss, turn, enraged) {
  const pattern = boss.pattern;
  const kind = pattern[(turn - 1) % pattern.length];
  const amount = intentAmount(boss, kind, turn, enraged);
  const counterSuit = suitForIntent(kind);
  return {
    kind,
    amount,
    icon: INTENTS[kind].icon,
    verb: INTENTS[kind].verb,
    text: INTENTS[kind].describe(amount),
    counterText: INTENTS[kind].counterText,
    counterSuitId: counterSuit ? counterSuit.id : null,
    counterGlyph: counterSuit ? counterSuit.glyph : "",
    counterName: counterSuit ? counterSuit.name : "",
  };
}

export function isCountered(intent, playedThisTurn) {
  if (!intent || !intent.counterSuitId) return false;
  return playedThisTurn.some((card) => card.suit === intent.counterSuitId);
}

// Resolves the enemy move. Returns a plain report the battle state applies:
// damage to player (before shield), heal to boss, energy penalty, notes.
export function resolveIntent(intent, countered, chargedBlast) {
  const report = {
    damage: 0, bossHeal: 0, energyPenalty: 0, bountyBonus: 0,
    newChargedBlast: 0, countered, notes: [],
  };
  if (chargedBlast > 0) {
    report.damage += chargedBlast;
    report.notes.push(`The charged blast lands for ${chargedBlast}!`);
  }
  if (intent.kind === "attack") {
    const dealt = countered ? Math.ceil(intent.amount / 2) : intent.amount;
    report.damage += dealt;
    report.notes.push(
      countered
        ? `You slip sideways: only ${dealt} damage gets through.`
        : `The boss hits you for ${dealt}.`,
    );
  } else if (intent.kind === "charge") {
    if (countered) {
      report.notes.push("Your VOLT card grounds the charge. Sparks everywhere, no blast.");
    } else {
      report.newChargedBlast = intent.amount;
      report.notes.push(`The boss is charging a ${intent.amount}-damage blast!`);
    }
  } else if (intent.kind === "drain") {
    if (countered) {
      report.notes.push("Your BLOOD card refuses the drain. The boss goes thirsty.");
    } else {
      report.damage += intent.amount;
      report.bossHeal += intent.amount;
      report.notes.push(`Drained for ${intent.amount}; the boss heals ${intent.amount}.`);
    }
  } else if (intent.kind === "jam") {
    if (countered) {
      report.bountyBonus += 15;
      report.notes.push("Your CHIP outbids the jammer: +15 pending bounty.");
    } else {
      report.energyPenalty += intent.amount;
      report.notes.push("Your hand is jammed: -1 energy next turn.");
    }
  }
  return report;
}

export function enrageCheck(boss, bossHp) {
  return bossHp > 0 && bossHp <= boss.hp * boss.phaseAt;
}
