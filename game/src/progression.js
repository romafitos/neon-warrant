// progression.js - a whole run: mode, contract, ladder, rewards, verdict.
import { starterDeckIds, rewardPoolIds, cardById } from "./dataCards.js";
import { ladderForRun } from "./dataBosses.js";
import { offerContracts } from "./dataContracts.js";
import { offerRelics, relicById } from "./dataRelics.js";
import { Deck, pickMany } from "./rngDeck.js";

export function freshStats() {
  return {
    cardsPlayed: 0,
    damageDealt: 0,
    shieldGained: 0,
    healed: 0,
    counters: 0,
    pushes: 0,
    busts: 0,
    bankTotal: 0,
    bestBankMult: 0,
    pendingPeak: 0,
    voltDamage: 0,
    ghostShield: 0,
    combos: {},
    suitPlays: { volt: 0, blood: 0, chip: 0, ghost: 0 },
    suitDamage: { volt: 0, blood: 0, chip: 0, ghost: 0 },
    suitShield: { volt: 0, blood: 0, chip: 0, ghost: 0 },
    battlesWon: 0,
    flawlessWins: 0,
    healthyWins: 0,
    closeWins: 0,
    fastWins: 0,
    maxEnergyTurn: 0,
  };
}

export function createRun(rng, mode) {
  return {
    rng,
    mode,
    contract: null,
    contractOffers: offerContracts(rng, 3),
    ladder: ladderForRun(rng, mode.bosses),
    stage: 0,
    hp: mode.playerHp,
    maxHp: mode.playerHp,
    score: 0,
    deck: new Deck(rng, starterDeckIds()),
    deckIds: starterDeckIds(),
    relics: [],
    battle: null,
    stats: freshStats(),
    contractDone: false,
    contractPaid: 0,
    finished: false,
    victory: false,
  };
}

export function currentBoss(run) {
  return run.ladder[run.stage] || null;
}

export function isFinalStage(run) {
  return run.stage >= run.ladder.length - 1;
}

// After a won battle: three doors — two cards and a relic, shuffled.
export function rollRewards(run) {
  const boss = currentBoss(run);
  const tier = boss ? boss.rewardTier : 1;
  const cardIds = pickMany(run.rng, rewardPoolIds(tier), 2);
  const relics = offerRelics(run.rng, run.relics.map((relic) => relic.id), 1);
  const rewards = cardIds.map((id) => ({ kind: "card", card: cardById(id) }));
  if (relics.length > 0) rewards.push({ kind: "relic", relic: relics[0] });
  else rewards.push({ kind: "heal", amount: 18 });
  return rewards;
}

export function takeReward(run, reward) {
  if (reward.kind === "card") {
    run.deck.addCard(reward.card.id);
    run.deckIds.push(reward.card.id);
    return `${reward.card.name} joins your deck.`;
  }
  if (reward.kind === "relic") {
    const relic = relicById(reward.relic.id);
    run.relics.push(relic);
    if (relic.kind === "max-hp") {
      run.maxHp += relic.value;
      run.hp = Math.min(run.maxHp, run.hp + relic.value);
    }
    return `${relic.name} bolted on: ${relic.text}`;
  }
  run.hp = Math.min(run.maxHp, run.hp + reward.amount);
  return `Patched up for ${reward.amount} health.`;
}

export function recordBattleResult(run, battle) {
  if (!battle.won) return;
  run.stats.battlesWon += 1;
  if (battle.damageTaken === 0) run.stats.flawlessWins += 1;
  if (run.hp > run.maxHp / 2) run.stats.healthyWins += 1;
  if (run.hp < 15) run.stats.closeWins += 1;
  if (battle.turn <= 4) run.stats.fastWins += 1;
}

export function contractProgress(run) {
  const contract = run.contract;
  if (!contract) return { value: 0, target: 1, done: false };
  const stats = run.stats;
  let value = 0;
  switch (contract.kind) {
    case "bank-mult": value = stats.bestBankMult; break;
    case "healthy-win": value = stats.healthyWins; break;
    case "suit-plays": value = stats.suitPlays[contract.suit] || 0; break;
    case "heal-total": value = stats.healed; break;
    case "pending-peak": value = stats.pendingPeak; break;
    case "counters": value = stats.counters; break;
    case "combo-kind": value = stats.combos[contract.combo] || 0; break;
    case "energy-turn": value = stats.maxEnergyTurn; break;
    case "flawless": value = stats.flawlessWins; break;
    case "reach-final": value = isFinalStage(run) ? 1 : 0; break;
    case "fast-win": value = stats.fastWins; break;
    case "shield-total": value = stats.shieldGained; break;
    case "cards-played": value = stats.cardsPlayed; break;
    case "bank-total": value = stats.bankTotal; break;
    case "suit-damage": value = stats.suitDamage[contract.suit] || 0; break;
    case "suit-shield": value = stats.suitShield[contract.suit] || 0; break;
    case "pushes": value = stats.pushes; break;
    case "close-win": value = stats.closeWins; break;
    case "win-run": value = run.victory ? 1 : 0; break;
    case "damage-total": value = stats.damageDealt; break;
    case "bosses-won": value = stats.battlesWon; break;
    case "relics-owned": value = run.relics.length; break;
    case "score-total": value = run.score; break;
    default: value = 0;
  }
  return { value, target: contract.target, done: value >= contract.target };
}

export function settleContract(run) {
  const progress = contractProgress(run);
  if (progress.done && !run.contractDone) {
    run.contractDone = true;
    run.contractPaid = run.contract.reward;
    run.score += run.contract.reward;
    return run.contract.reward;
  }
  return 0;
}

export function finalGrade(run) {
  const score = run.score;
  if (run.victory && score >= 7000) return { grade: "S", title: "SULTAN OF THE ROOFTOPS" };
  if (run.victory && score >= 5500) return { grade: "A", title: "LEGENDARY HUNTER" };
  if (run.victory) return { grade: "B", title: "WARRANT CLEARED" };
  if (score >= 3500) return { grade: "C", title: "FEARED, NOT FINISHED" };
  if (score >= 1800) return { grade: "D", title: "NEON ALSO-RAN" };
  return { grade: "E", title: "RAIN-SOAKED ROOKIE" };
}
