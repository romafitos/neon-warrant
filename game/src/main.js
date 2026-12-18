// main.js - NEON WARRANT entry point: screens, actions, shot setups.
import { MODES, modeById } from "./dataContracts.js";
import { cardById } from "./dataCards.js";
import { makeRng, seedFromClock } from "./rngDeck.js";
import { createBattle, playCard, bankNow, endTurn } from "./battleState.js";
import {
  createRun, currentBoss, rollRewards, takeReward,
  recordBattleResult, settleContract,
} from "./progression.js";
import { battleScreenHtml } from "./renderTable.js";
import {
  titleScreenHtml, modeScreenHtml, contractScreenHtml,
  rewardScreenHtml, resultScreenHtml,
} from "./renderScreens.js";
import {
  floatNumber, damageFloat, healFloat, bountyFloat,
  toast, shakeStage, confettiBurst, startRain, sparkBurst,
} from "./animations.js";
import { guideScreenHtml, vaultScreenHtml } from "./renderGuide.js";
import { recordRun } from "./saveScore.js";
import { finalGrade } from "./progression.js";
import { tauntFor, postcardFor } from "./dataFlavor.js";
import { EVENTS, relicById } from "./dataRelics.js";
import { sfx, setMuted, isMuted, startMusic } from "./soundSynth.js";
import { bindKeyboard, watchResize } from "./inputKeys.js";

const app = document.getElementById("app");
const game = {
  screen: "title",
  run: null,
  rewards: [],
  rewardMessage: "",
  seed: seedFromClock(),
};

function render() {
  if (game.screen === "title") app.innerHTML = titleScreenHtml();
  else if (game.screen === "guide") app.innerHTML = guideScreenHtml();
  else if (game.screen === "vault") app.innerHTML = vaultScreenHtml();
  else if (game.screen === "modes") app.innerHTML = modeScreenHtml();
  else if (game.screen === "contracts") app.innerHTML = contractScreenHtml(game.run);
  else if (game.screen === "battle") app.innerHTML = battleScreenHtml(game.run);
  else if (game.screen === "reward") {
    app.innerHTML = rewardScreenHtml(game.run, game.rewards, game.rewardMessage);
  } else if (game.screen === "result") {
    if (!game.run.ledgerRecorded) {
      game.run.ledgerRecorded = true;
      recordRun(game.run, finalGrade(game.run).grade);
    }
    app.innerHTML = resultScreenHtml(game.run);
  }
}

function newRun(mode) {
  const rng = makeRng(game.seed);
  game.run = createRun(rng, mode);
  game.screen = "contracts";
  render();
}

function beginBattle() {
  const run = game.run;
  run.battle = createBattle(run, currentBoss(run));
  game.screen = "battle";
  sfx.deal();
  const event = EVENTS[Math.floor(run.rng() * EVENTS.length)];
  toast(`${event.icon} ${event.name}: ${event.text}`);
  window.setTimeout(() => {
    toast(`🎯 ${run.battle.boss.name} — ${postcardFor(run.battle.boss.district)}`);
  }, 2700);
  render();
}

function afterBattleIfOver() {
  const run = game.run;
  const battle = run.battle;
  if (!battle.over) return false;
  recordBattleResult(run, battle);
  if (battle.won) {
    sfx.win();
    confettiBurst(80);
    const isLast = run.stage >= run.ladder.length - 1;
    if (isLast) {
      run.victory = true;
      run.finished = true;
      settleContract(run);
      game.screen = "result";
    } else {
      game.rewards = rollRewards(run);
      game.rewardMessage = battle.log;
      game.screen = "reward";
    }
  } else {
    sfx.lose();
    shakeStage();
    run.finished = true;
    settleContract(run);
    game.screen = "result";
  }
  render();
  return true;
}

function doPlayIndex(index) {
  if (game.screen !== "battle") return;
  const run = game.run;
  const battle = run.battle;
  const energyBefore = battle.energy;
  const report = playCard(run, battle, index);
  if (!report) {
    toast("⚡ Not enough energy for that card");
    return;
  }
  run.stats.maxEnergyTurn = Math.max(
    run.stats.maxEnergyTurn,
    battle.playedThisTurn.reduce((sum, card) => sum + card.cost, 0),
  );
  void energyBefore;
  sfx.playCard();
  damageFloat(report.damage);
  if (report.heal > 0) healFloat(report.heal);
  if (report.combos.length > 0) {
    sfx.combo();
    sparkBurst(640, 300, 22);
    floatNumber(`x${battle.pot.multiplier} MULTIPLIER!`, 500, 250, "#ff2ea6");
    toast(`${report.combos.map((combo) => combo.icon + " " + combo.name).join(" + ")}!`);
  }
  if (!afterBattleIfOver()) render();
}

function doBank() {
  if (game.screen !== "battle") return;
  const result = bankNow(game.run, game.run.battle);
  if (!result) {
    toast("🏦 Pot is empty — play cards first");
    return;
  }
  sfx.bank();
  bountyFloat(result.value);
  toast(`🏦 BANKED ${result.value} bounty!`);
  render();
}

function doEndTurn(push) {
  if (game.screen !== "battle") return;
  const run = game.run;
  const report = endTurn(run, run.battle, push);
  if (!report) return;
  if (report.pushed) sfx.push();
  if (report.countered) {
    sfx.counter();
    toast(`👁️ INTENT COUNTERED! "${tauntFor(run.rng, "countered")}"`);
  }
  if (report.bustLost > 0) {
    sfx.bust();
    shakeStage();
    toast(`💥 BUST! Lost ${report.bustLost} pending bounty`);
  } else if (report.damageTaken > 0) {
    sfx.hurt();
    shakeStage();
    floatNumber(`-${report.damageTaken} ❤`, 340, 500, "#ff3b57");
  }
  if (!afterBattleIfOver()) {
    sfx.deal();
    render();
  }
}

function handleAction(action, index) {
  sfx.click();
  if (action === "to-modes") {
    game.screen = "modes";
    render();
  } else if (action === "to-guide") {
    game.screen = "guide";
    render();
  } else if (action === "to-vault") {
    game.screen = "vault";
    render();
  } else if (action === "to-title") {
    game.screen = "title";
    render();
  } else if (action === "quick-start") {
    newRun(MODES[0]);
    game.run.contract = game.run.contractOffers[0];
    beginBattle();
  } else if (action === "pick-mode") {
    newRun(MODES[index] || MODES[0]);
  } else if (action === "pick-contract") {
    game.run.contract = game.run.contractOffers[index];
    toast(`📜 Contract signed: ${game.run.contract.name}`);
    beginBattle();
  } else if (action === "pick-reward") {
    const message = takeReward(game.run, game.rewards[index]);
    toast(`🎁 ${message}`);
    game.run.stage += 1;
    beginBattle();
  } else if (action === "bank") {
    doBank();
  } else if (action === "push") {
    doEndTurn(true);
  } else if (action === "end") {
    doEndTurn(false);
  } else if (action === "restart") {
    game.seed = seedFromClock();
    game.run = null;
    game.screen = "title";
    render();
  }
}

app.addEventListener("click", (event) => {
  startMusic();
  const cardNode = event.target.closest("[data-hand-index]");
  if (cardNode) {
    doPlayIndex(Number(cardNode.dataset.handIndex));
    return;
  }
  const button = event.target.closest("[data-action]");
  if (button) handleAction(button.dataset.action, Number(button.dataset.index || 0));
});

bindKeyboard({
  playIndex: doPlayIndex,
  bank: doBank,
  push: () => doEndTurn(true),
  endTurn: () => doEndTurn(false),
  confirm: () => {
    if (game.screen === "title") handleAction("to-modes", 0);
    else if (game.screen === "result") handleAction("restart", 0);
  },
  toggleMute: () => {
    setMuted(!isMuted());
    toast(isMuted() ? "🔇 Sound off" : "🔊 Sound on");
  },
});

// ---- screenshot setups: real game states, arranged for the camera ----
function shotRun(modeId) {
  const rng = makeRng(20261218);
  const run = createRun(rng, modeById(modeId));
  run.contract = run.contractOffers[0];
  game.run = run;
  return run;
}

function setupCoverShot() {
  const run = shotRun("jackpot-run");
  run.stage = 3;
  run.score = 1240;
  run.hp = 58;
  // Two battery relics + the aegis: 6 energy a turn, shield from the start,
  // so the arranged turn still shows energy left after the big play.
  run.relics = [relicById("r02"), relicById("r19"), relicById("r03")];
  run.battle = createBattle(run, currentBoss(run));
  const battle = run.battle;
  battle.turn = 4;
  battle.hand = [
    "overcharged-duelist-street", "leeching-duelist-street",
    "gilded-duelist-street", "phantom-duelist-street",
    "stormbound-bruiser-epic", "loaded-king-legendary",
  ].map((id) => cardById(id));
  // Play the four 5s: PAIR + TRIPLE STAMP + QUAD WARRANT + FULL CIRCUIT.
  playCard(run, battle, 0);
  playCard(run, battle, 0);
  playCard(run, battle, 0);
  playCard(run, battle, 0);
  battle.hand.push(
    cardById("phantom-queen-epic"),
    cardById("crimson-jack-rare"),
    cardById("overcharged-herald-rare"),
  );
  battle.log = "Four 5s, four suits: QUAD + FULL CIRCUIT! Bank the pot or push?";
  game.screen = "battle";
  render();
}

function setupWinShot() {
  const run = shotRun("bounty-hunt");
  run.stage = run.ladder.length - 1;
  run.victory = true;
  run.finished = true;
  run.score = 7240;
  run.hp = 31;
  run.stats.battlesWon = run.ladder.length;
  run.stats.cardsPlayed = 47;
  run.stats.counters = 9;
  run.stats.pushes = 6;
  run.stats.busts = 1;
  run.stats.healed = 31;
  run.stats.damageDealt = 720;
  run.stats.bankTotal = 4200;
  run.stats.bestBankMult = 7;
  run.stats.combos = { pair: 4, trips: 2, quad: 1, flush: 2, overclock: 1, "full-circuit": 1 };
  run.contractDone = true;
  run.contractPaid = run.contract.reward;
  game.screen = "result";
  render();
  confettiBurst(90);
}

function setupLossShot() {
  const run = shotRun("bounty-hunt");
  run.stage = 4;
  run.finished = true;
  run.victory = false;
  run.score = 940;
  run.hp = 0;
  run.stats.battlesWon = 4;
  run.stats.cardsPlayed = 33;
  run.stats.counters = 5;
  run.stats.pushes = 4;
  run.stats.busts = 2;
  game.screen = "result";
  render();
}

function boot() {
  watchResize();
  startRain();
  const params = new URLSearchParams(window.location.search);
  const shot = params.get("shot");
  if (shot) {
    const stage = document.getElementById("stage");
    stage.style.transform = "none";
    stage.style.marginTop = "0";
    document.body.classList.add("shot");
  }
  if (shot === "cover") setupCoverShot();
  else if (shot === "win") setupWinShot();
  else if (shot === "loss") setupLossShot();
  else if (shot === "title") render();
  else render();
}

// Small handle for automated playthrough checks.
window.__neonWarrant = {
  game,
  handleAction,
  doPlayIndex,
  doBank,
  doEndTurn,
  state() {
    const run = game.run;
    return {
      screen: game.screen,
      hp: run ? run.hp : null,
      score: run ? run.score : null,
      stage: run ? run.stage : null,
      bossHp: run && run.battle ? run.battle.bossHp : null,
      hand: run && run.battle ? run.battle.hand.map((card) => card.id) : [],
      energy: run && run.battle ? run.battle.energy : null,
      pending: run && run.battle ? run.battle.pot.pending : null,
      multiplier: run && run.battle ? run.battle.pot.multiplier : null,
      battleOver: run && run.battle ? run.battle.over : null,
      victory: run ? run.victory : null,
    };
  },
};

boot();
