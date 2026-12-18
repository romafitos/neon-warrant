// battleState.js - one duel against one robot boss, start to finish.
import { cardById } from "./dataCards.js";
import { detectNewCombos } from "./comboRules.js";
import { nextIntent, isCountered, resolveIntent, enrageCheck } from "./enemyIntent.js";
import {
  createPot, addPending, raiseMultiplier, bankPot, pushPot, bustCheck,
} from "./riskBank.js";
import { relicValue } from "./dataRelics.js";

export function createBattle(run, boss) {
  const startMult = Math.max(
    1, ...run.relics.filter((relic) => relic.kind === "start-mult")
      .map((relic) => relic.value),
  );
  const battle = {
    boss,
    bossHp: boss.hp,
    bossMaxHp: boss.hp,
    turn: 1,
    energy: 0,
    maxEnergy: run.mode.energy + relicValue(run.relics, "energy-plus", 0),
    handSize: 5 + relicValue(run.relics, "hand-plus", 0),
    hand: [],
    playedThisTurn: [],
    announcedCombos: [],
    shield: relicValue(run.relics, "start-shield", 0),
    pot: createPot(startMult),
    startMult,
    intent: null,
    chargedBlast: 0,
    energyPenalty: 0,
    enraged: false,
    damageTaken: 0,
    cardsPlayed: 0,
    counters: 0,
    log: `${boss.name} waits under the neon. ${boss.quip}`,
    lastCombo: null,
    over: false,
    won: false,
  };
  const battleHeal = relicValue(run.relics, "battle-heal", 0);
  if (battleHeal > 0) {
    run.hp = Math.min(run.maxHp, run.hp + battleHeal);
  }
  startTurn(run, battle, true);
  return battle;
}

export function startTurn(run, battle, firstTurn) {
  battle.energy = Math.max(1, battle.maxEnergy - battle.energyPenalty);
  battle.energyPenalty = 0;
  battle.playedThisTurn = [];
  battle.announcedCombos = [];
  battle.lastCombo = null;
  if (!firstTurn) battle.turn += 1;
  const drawnIds = run.deck.drawMany(battle.handSize - battle.hand.length);
  for (const id of drawnIds) battle.hand.push(cardById(id));
  battle.intent = nextIntent(battle.boss, battle.turn, battle.enraged);
  return drawnIds.length;
}

export function canPlay(battle, card) {
  return !battle.over && card.cost <= battle.energy;
}

function cardDamage(run, card) {
  let damage = card.power + relicValue(run.relics, "power-plus", 0);
  for (const relic of run.relics) {
    if (relic.kind === "suit-power" && relic.suit === card.suit) damage += relic.value;
  }
  if (card.suit === battleWeakness(run)) damage += 3;
  return damage;
}

function battleWeakness(run) {
  return run.battle ? run.battle.boss.weakness : null;
}

function cardShield(run, card) {
  let shield = card.shield;
  for (const relic of run.relics) {
    if (relic.kind === "suit-shield" && relic.suit === card.suit) shield += relic.value;
  }
  return shield;
}

function cardHeal(run, card) {
  let heal = card.heal;
  for (const relic of run.relics) {
    if (relic.kind === "suit-heal" && relic.suit === card.suit) heal += relic.value;
  }
  return heal;
}

function cardBounty(run, card) {
  let bounty = card.bounty + relicValue(run.relics, "bounty-plus", 0);
  for (const relic of run.relics) {
    if (relic.kind === "suit-bounty" && relic.suit === card.suit) bounty *= relic.value;
  }
  return bounty;
}

// Plays hand[index]. Returns a report for animation/sound, or null.
export function playCard(run, battle, index) {
  const card = battle.hand[index];
  if (!card || !canPlay(battle, card)) return null;
  battle.hand.splice(index, 1);
  battle.energy -= card.cost;
  battle.playedThisTurn.push(card);
  battle.cardsPlayed += 1;
  run.stats.cardsPlayed += 1;
  run.stats.suitPlays[card.suit] += 1;

  const damage = cardDamage(run, card);
  const shield = cardShield(run, card);
  const heal = cardHeal(run, card);
  const bounty = cardBounty(run, card);
  battle.bossHp = Math.max(0, battle.bossHp - damage);
  battle.shield += shield;
  run.hp = Math.min(run.maxHp, run.hp + heal);
  addPending(battle.pot, bounty);
  run.stats.damageDealt += damage;
  run.stats.shieldGained += shield;
  run.stats.healed += heal;
  run.stats.suitDamage[card.suit] += damage;
  run.stats.suitShield[card.suit] += shield;
  if (card.suit === "volt") run.stats.voltDamage += damage;
  if (card.suit === "ghost") run.stats.ghostShield += shield;
  run.stats.maxEnergyTurn = Math.max(
    run.stats.maxEnergyTurn,
    battle.playedThisTurn.reduce((sum, played) => sum + played.cost, 0),
  );
  run.stats.pendingPeak = Math.max(run.stats.pendingPeak, battle.pot.pending);

  const freshCombos = detectNewCombos(battle.playedThisTurn, battle.announcedCombos);
  const comboReports = [];
  for (const combo of freshCombos) {
    battle.announcedCombos.push(combo.id);
    const extra = relicValue(run.relics, "combo-mult", 0);
    raiseMultiplier(battle.pot, combo.multBonus + extra, run.mode.multCap);
    addPending(battle.pot, combo.bountyBonus * run.mode.scoreScale);
    battle.lastCombo = combo;
    run.stats.combos[combo.id] = (run.stats.combos[combo.id] || 0) + 1;
    comboReports.push(combo);
  }

  let drawn = [];
  if (card.draw > 0) {
    drawn = run.deck.drawMany(card.draw).map((id) => cardById(id));
    for (const drawnCard of drawn) battle.hand.push(drawnCard);
  }

  battle.log = `${card.name}: ${damage} damage`
    + (shield ? `, +${shield} shield` : "")
    + (heal ? `, +${heal} health` : "")
    + `, +${bounty} pending bounty.`;
  if (comboReports.length > 0) {
    battle.log += ` ${comboReports.map((combo) => combo.name).join(" + ")}! Multiplier x${battle.pot.multiplier}.`;
  }
  updateEnrage(battle);
  if (battle.bossHp <= 0) finishBattle(run, battle, true);
  return { card, damage, shield, heal, bounty, combos: comboReports, drawn };
}

function updateEnrage(battle) {
  if (!battle.enraged && enrageCheck(battle.boss, battle.bossHp)) {
    battle.enraged = true;
    battle.log += ` ${battle.boss.name} ENRAGES — intents hit harder!`;
  }
}

export function bankNow(run, battle) {
  if (battle.over || battle.pot.pending === 0) return null;
  const before = battle.pot.multiplier;
  const result = bankPot(battle.pot, battle.startMult);
  run.score += result.value;
  run.stats.bankTotal += result.value;
  run.stats.bestBankMult = Math.max(run.stats.bestBankMult, before);
  const heal = run.mode.bankHeal + relicValue(run.relics, "bank-heal", 0);
  run.hp = Math.min(run.maxHp, run.hp + heal);
  battle.log = `BANKED ${result.pending} x${result.multiplier} = ${result.value} bounty! +${heal} health.`;
  return { ...result, heal };
}

// Ends the turn. push=true raises the multiplier first (the greedy line);
// push=false is the plain end. Either way the boss then acts.
export function endTurn(run, battle, push) {
  if (battle.over) return null;
  const report = { pushed: false, countered: false, damageTaken: 0, bustLost: 0, notes: [] };
  if (push && battle.pot.pending > 0) {
    const pushed = pushPot(battle.pot, run.mode.multCap);
    report.pushed = true;
    run.stats.pushes += 1;
    report.notes.push(`PUSH! Multiplier x${battle.pot.multiplier}. The pot rides another turn.`);
    const pushDraw = relicValue(run.relics, "push-draw", 0);
    if (pushDraw > 0) {
      const drawn = run.deck.drawMany(pushDraw).map((id) => cardById(id));
      for (const card of drawn) battle.hand.push(card);
      report.notes.push(`Push relics: drew ${drawn.length} cards for the push.`);
    }
    if (pushed.atCap) report.notes.push("Multiplier is at the cap — bank it!");
  }

  const countered = isCountered(battle.intent, battle.playedThisTurn);
  report.countered = countered;
  if (countered) {
    battle.counters += 1;
    run.stats.counters += 1;
    const counterDamage = relicValue(run.relics, "counter-damage", 0);
    if (counterDamage > 0) {
      battle.bossHp = Math.max(0, battle.bossHp - counterDamage);
      report.notes.push(`Counter relics zap the boss for ${counterDamage}.`);
    }
  }
  const move = resolveIntent(battle.intent, countered, battle.chargedBlast);
  battle.chargedBlast = move.newChargedBlast;
  battle.energyPenalty = move.energyPenalty;
  if (move.bountyBonus > 0) addPending(battle.pot, move.bountyBonus);
  if (move.bossHeal > 0) {
    battle.bossHp = Math.min(battle.bossMaxHp, battle.bossHp + move.bossHeal);
  }
  for (const note of move.notes) report.notes.push(note);

  const blocked = Math.min(battle.shield, move.damage);
  battle.shield -= blocked;
  const through = move.damage - blocked;
  if (blocked > 0) report.notes.push(`Shield eats ${blocked} of it.`);
  run.hp = Math.max(0, run.hp - through);
  battle.damageTaken += through;
  report.damageTaken = through;

  const keep = Math.max(
    0, ...run.relics.filter((relic) => relic.kind === "bust-keep")
      .map((relic) => relic.value),
  );
  report.bustLost = bustCheck(battle.pot, through, keep);
  if (report.bustLost > 0) {
    report.notes.push(`BUST! The heavy hit scatters ${report.bustLost} pending bounty.`);
    run.stats.busts += 1;
  }

  // Discard the played cards, keep the unplayed hand for next turn.
  for (const card of battle.playedThisTurn) run.deck.discard(card.id);
  battle.log = report.notes.join(" ");
  updateEnrage(battle);

  if (battle.bossHp <= 0) {
    finishBattle(run, battle, true);
  } else if (run.hp <= 0) {
    finishBattle(run, battle, false);
  } else {
    startTurn(run, battle, false);
  }
  return report;
}

function finishBattle(run, battle, won) {
  battle.over = true;
  battle.won = won;
  if (won) {
    // Whatever is still pending banks at the current multiplier: the
    // killing blow should never feel like a punishment.
    const result = bankPot(battle.pot, battle.startMult);
    let bossBounty = battle.boss.bounty;
    for (const relic of run.relics) {
      if (relic.kind === "boss-bounty") bossBounty = Math.round(bossBounty * relic.value);
    }
    run.score += result.value + bossBounty;
    run.stats.bankTotal += result.value;
    battle.winBanked = result.value;
    battle.winBounty = bossBounty;
    battle.log = `${battle.boss.name} folds! Banked ${result.value} + ${bossBounty} boss bounty.`;
  } else {
    battle.log = `Your visor cracks. ${battle.boss.name} keeps the rooftop tonight.`;
  }
  for (const card of battle.hand) run.deck.discard(card.id);
  for (const card of battle.playedThisTurn) run.deck.discard(card.id);
  battle.hand = [];
  battle.playedThisTurn = [];
}
