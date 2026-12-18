// dataFlavor.js - rooftop atmosphere: boss taunts and hunter one-liners.
export const BOSS_TAUNTS = {
  attack: [
    "Hold still, hunter. The neon wants a portrait.",
    "My fists have their own warrant. For you.",
    "Dodge this and the rain still gets you.",
  ],
  charge: [
    "Charging… charging… your obituary is buffering.",
    "Feel that hum? That is your name being erased.",
    "One more second and the rooftop lights up. With you.",
  ],
  drain: [
    "Your coolant smells like courage. Delicious.",
    "Share the heartbeat, hunter. Sharing is caring.",
    "I only take a little. Every turn. Forever.",
  ],
  jam: [
    "Static! Your cards are thinking in traffic now.",
    "I jammed the signal. Even your luck is buffering.",
    "No bars, no cards, no mercy.",
  ],
  enrage: [
    "ENOUGH. The gloves come off. The arms too.",
    "You scratched the chrome. Now the chrome scratches back.",
    "Phase two, hunter. There is no phase three for you.",
  ],
  countered: [
    "Impossible! Nobody reads my tells!",
    "You… you actually watched the intent icon?",
    "Fine. FINE. The next one is personal.",
  ],
};

export const HUNTER_LINES = [
  "Warrant served, one card at a time.",
  "Jakarta rain, Jakarta rules: bank or bust.",
  "I did not climb this rooftop to fold.",
  "Your bounty buys my next coat of paint.",
  "Neon looks good on a wanted poster.",
  "Every combo is a signature. Mine is illegible and expensive.",
];

export const DISTRICT_POSTCARDS = [
  { district: "Blok M", line: "Arcade tokens and midnight satay smoke." },
  { district: "Kuningan", line: "Glass towers arguing with the thunder." },
  { district: "Tebet", line: "Warung steam over a river of headlights." },
  { district: "Cawang", line: "Every bus in the city, idling like a threat." },
  { district: "Sudirman", line: "The avenue that never sleeps, only recharges." },
  { district: "Depok Edge", line: "Where the neon gives up and the stars start." },
  { district: "Merdeka Square", line: "A flame, a square, a thousand witnesses." },
  { district: "Sunda Kelapa", line: "Old harbour masts against a copper moon." },
  { district: "Senayan", line: "Mall air-conditioning and diamond prices." },
  { district: "Inner Ring Road", line: "Toll gates tolling like church bells." },
  { district: "Kota Tua", line: "Three centuries of ghosts playing cards." },
  { district: "Rooftop of Rooftops", line: "Above the weather. Below nobody." },
  { district: "Kemang", line: "Night markets and umbrella sellers in the rain." },
  { district: "Menteng", line: "Old money, new chrome, quiet streets." },
  { district: "Glodok", line: "Lanterns over a thousand glowing shopfronts." },
  { district: "Ancol", line: "Ferris wheels turning over a black sea." },
  { district: "Ragunan", line: "Zoo gates and something pacing behind them." },
  { district: "SCBD", line: "Skybridges between towers that never sleep." },
];

export function tauntFor(rng, moment) {
  const lines = BOSS_TAUNTS[moment] || BOSS_TAUNTS.attack;
  return lines[Math.floor(rng() * lines.length)];
}

export function hunterLine(rng) {
  return HUNTER_LINES[Math.floor(rng() * HUNTER_LINES.length)];
}

export function postcardFor(district) {
  for (const card of DISTRICT_POSTCARDS) {
    if (card.district === district) return card.line;
  }
  return "Somewhere the neon is always on.";
}
