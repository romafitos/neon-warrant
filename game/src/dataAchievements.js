// dataAchievements.js - 20 hunter medals judged from a finished run.
export const ACHIEVEMENTS = [
  { id: "a01", icon: "🎯", name: "First Warrant", text: "Defeat any boss.", test: (run) => run.stats.battlesWon >= 1 },
  { id: "a02", icon: "🪜", name: "Halfway Up", text: "Defeat 3 bosses in one run.", test: (run) => run.stats.battlesWon >= 3 },
  { id: "a03", icon: "👑", name: "Sultan Slayer", text: "Defeat the Neon Sultan.", test: (run) => run.victory },
  { id: "a04", icon: "🏦", name: "Banker", text: "Bank 500 total bounty.", test: (run) => run.stats.bankTotal >= 500 },
  { id: "a05", icon: "💎", name: "High Banker", text: "Bank 1,500 total bounty.", test: (run) => run.stats.bankTotal >= 1500 },
  { id: "a06", icon: "🎰", name: "Push Artist", text: "Push the multiplier 3 times.", test: (run) => run.stats.pushes >= 3 },
  { id: "a07", icon: "🧨", name: "Bust Survivor", text: "Bust once and keep hunting.", test: (run) => run.stats.busts >= 1 },
  { id: "a08", icon: "👁️", name: "Intent Reader", text: "Counter 5 boss intents.", test: (run) => run.stats.counters >= 5 },
  { id: "a09", icon: "🔮", name: "Oracle", text: "Counter 10 boss intents.", test: (run) => run.stats.counters >= 10 },
  { id: "a10", icon: "🔌", name: "Full Circuit", text: "Land the four-suit combo.", test: (run) => (run.stats.combos["full-circuit"] || 0) >= 1 },
  { id: "a11", icon: "🚀", name: "Overclocker", text: "Land the overclock combo.", test: (run) => (run.stats.combos.overclock || 0) >= 1 },
  { id: "a12", icon: "🌈", name: "Neon Flush", text: "Land 2 flush combos.", test: (run) => (run.stats.combos.flush || 0) >= 2 },
  { id: "a13", icon: "🛡️", name: "Untouchable", text: "Win a battle taking no damage.", test: (run) => run.stats.flawlessWins >= 1 },
  { id: "a14", icon: "⚡", name: "Quick Draw", text: "Win a battle in 4 turns or fewer.", test: (run) => run.stats.fastWins >= 1 },
  { id: "a15", icon: "❤️", name: "Close Call", text: "Win a battle below 15 health.", test: (run) => run.stats.closeWins >= 1 },
  { id: "a16", icon: "🎴", name: "Card Shark", text: "Play 40 cards in one run.", test: (run) => run.stats.cardsPlayed >= 40 },
  { id: "a17", icon: "✖️", name: "Multiplier Royalty", text: "Bank at x6 or higher.", test: (run) => run.stats.bestBankMult >= 6 },
  { id: "a18", icon: "📜", name: "Contract Keeper", text: "Complete your signed contract.", test: (run) => run.contractDone },
  { id: "a19", icon: "🧲", name: "Relic Hunter", text: "Carry 3 relics at once.", test: (run) => run.relics.length >= 3 },
  { id: "a20", icon: "🌧️", name: "Rain Veteran", text: "Score 1,000 bounty in one run.", test: (run) => run.score >= 1000 },
];

export function earnedAchievements(run) {
  return ACHIEVEMENTS.filter((medal) => {
    try {
      return medal.test(run);
    } catch {
      return false;
    }
  });
}

export function achievementStripHtml(run, escapeHtml) {
  const earned = earnedAchievements(run);
  if (earned.length === 0) return "";
  const chips = earned.map((medal) => (
    `<span class="count-chip" title="${escapeHtml(medal.text)}">${medal.icon} ${escapeHtml(medal.name)}</span>`
  )).join("");
  return `<div class="kicker">🏅 Medals earned ${earned.length}/${ACHIEVEMENTS.length}</div>`
    + `<div class="count-strip" style="justify-content:center">${chips}</div>`;
}
