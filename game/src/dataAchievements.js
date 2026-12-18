// dataAchievements.js - 40 hunter medals judged from a finished run.
export const ACHIEVEMENTS = [
  { id: "a01", icon: "🎯", name: "First Warrant", text: "Defeat any boss.",
    test: (run) => run.stats.battlesWon >= 1 },
  { id: "a02", icon: "🪜", name: "Halfway Up", text: "Defeat 3 bosses in one run.",
    test: (run) => run.stats.battlesWon >= 3 },
  { id: "a03", icon: "👑", name: "Sultan Slayer", text: "Defeat the Neon Sultan.",
    test: (run) => run.victory },
  { id: "a04", icon: "🏦", name: "Banker", text: "Bank 500 total bounty.",
    test: (run) => run.stats.bankTotal >= 500 },
  { id: "a05", icon: "💎", name: "High Banker", text: "Bank 1,500 total bounty.",
    test: (run) => run.stats.bankTotal >= 1500 },
  { id: "a06", icon: "🎰", name: "Push Artist", text: "Push the multiplier 3 times.",
    test: (run) => run.stats.pushes >= 3 },
  { id: "a07", icon: "🧨", name: "Bust Survivor", text: "Bust once and keep hunting.",
    test: (run) => run.stats.busts >= 1 },
  { id: "a08", icon: "👁️", name: "Intent Reader", text: "Counter 5 boss intents.",
    test: (run) => run.stats.counters >= 5 },
  { id: "a09", icon: "🔮", name: "Oracle", text: "Counter 10 boss intents.",
    test: (run) => run.stats.counters >= 10 },
  { id: "a10", icon: "🔌", name: "Full Circuit", text: "Land the four-suit combo.",
    test: (run) => (run.stats.combos["full-circuit"] || 0) >= 1 },
  { id: "a11", icon: "🚀", name: "Overclocker", text: "Land the overclock combo.",
    test: (run) => (run.stats.combos.overclock || 0) >= 1 },
  { id: "a12", icon: "🌈", name: "Neon Flush", text: "Land 2 flush combos.",
    test: (run) => (run.stats.combos.flush || 0) >= 2 },
  { id: "a13", icon: "🛡️", name: "Untouchable", text: "Win a battle taking no damage.",
    test: (run) => run.stats.flawlessWins >= 1 },
  { id: "a14", icon: "⚡", name: "Quick Draw", text: "Win a battle in 4 turns or fewer.",
    test: (run) => run.stats.fastWins >= 1 },
  { id: "a15", icon: "❤️", name: "Close Call", text: "Win a battle below 15 health.",
    test: (run) => run.stats.closeWins >= 1 },
  { id: "a16", icon: "🎴", name: "Card Shark", text: "Play 40 cards in one run.",
    test: (run) => run.stats.cardsPlayed >= 40 },
  { id: "a17", icon: "✖️", name: "Multiplier Royalty", text: "Bank at x6 or higher.",
    test: (run) => run.stats.bestBankMult >= 6 },
  { id: "a18", icon: "📜", name: "Contract Keeper", text: "Complete your signed contract.",
    test: (run) => run.contractDone },
  { id: "a19", icon: "🧲", name: "Relic Hunter", text: "Carry 3 relics at once.",
    test: (run) => run.relics.length >= 3 },
  { id: "a20", icon: "🌧️", name: "Rain Veteran", text: "Score 1,000 bounty in one run.",
    test: (run) => run.score >= 1000 },
  { id: "a21", icon: "4️⃣", name: "Quad Stampede", text: "Land the QUAD WARRANT combo.",
    test: (run) => (run.stats.combos.quad || 0) >= 1 },
  { id: "a22", icon: "👯", name: "Double Trouble", text: "Land 2 TWO-PAIR combos.",
    test: (run) => (run.stats.combos["two-pair"] || 0) >= 2 },
  { id: "a23", icon: "🏃", name: "Grand Runner", text: "Land the GRAND RUN combo.",
    test: (run) => (run.stats.combos["grand-run"] || 0) >= 1 },
  { id: "a24", icon: "♟️", name: "Court Intruder", text: "Land the ROYAL COURT combo.",
    test: (run) => (run.stats.combos["royal-court"] || 0) >= 1 },
  { id: "a25", icon: "🔩", name: "Scrap Dealer", text: "Deal 700 total damage.",
    test: (run) => run.stats.damageDealt >= 700 },
  { id: "a26", icon: "☂️", name: "Umbrella Saint", text: "Gain 140 total shield.",
    test: (run) => run.stats.shieldGained >= 140 },
  { id: "a27", icon: "🧊", name: "Coolant Royalty", text: "Heal 70 total health.",
    test: (run) => run.stats.healed >= 70 },
  { id: "a28", icon: "🐋", name: "Vault Whale", text: "Bank 3,000 total bounty.",
    test: (run) => run.stats.bankTotal >= 3000 },
  { id: "a29", icon: "🌕", name: "Moonshot Banker", text: "Bank at x8 or higher.",
    test: (run) => run.stats.bestBankMult >= 8 },
  { id: "a30", icon: "🎽", name: "Deck Marathoner", text: "Play 70 cards in one run.",
    test: (run) => run.stats.cardsPlayed >= 70 },
  { id: "a31", icon: "🧠", name: "Mind Reader", text: "Counter 15 boss intents.",
    test: (run) => run.stats.counters >= 15 },
  { id: "a32", icon: "🧰", name: "Walking Arsenal", text: "Carry 5 relics at once.",
    test: (run) => run.relics.length >= 5 },
  { id: "a33", icon: "🏠", name: "House Party", text: "Land the FULL HOUSE combo.",
    test: (run) => (run.stats.combos["full-house"] || 0) >= 1 },
  { id: "a34", icon: "🌈", name: "Rainbow Runner", text: "Land the RAINBOW RUN combo.",
    test: (run) => (run.stats.combos["rainbow-run"] || 0) >= 1 },
  { id: "a35", icon: "🔋", name: "Surge Rider", text: "Land the SURGE combo.",
    test: (run) => (run.stats.combos.surge || 0) >= 1 },
  { id: "a36", icon: "🎴", name: "Grand Flusher", text: "Land the GRAND FLUSH combo.",
    test: (run) => (run.stats.combos["grand-flush"] || 0) >= 1 },
  { id: "a37", icon: "🏙️", name: "High Runner", text: "Land the HIGH RUN combo.",
    test: (run) => (run.stats.combos["high-run"] || 0) >= 1 },
  { id: "a38", icon: "👹", name: "Rival Hunter", text: "Defeat 6 rival hunters in one run.",
    test: (run) => run.stats.battlesWon >= 6 },
  { id: "a39", icon: "📚", name: "Codex Scholar", text: "Play 90 cards in one run.",
    test: (run) => run.stats.cardsPlayed >= 90 },
  { id: "a40", icon: "🎰", name: "High Roller", text: "Bank at x10 or higher.",
    test: (run) => run.stats.bestBankMult >= 10 },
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
