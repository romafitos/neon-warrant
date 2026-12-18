// dataBosses.js - 36 rival robot hunters across neon Jakarta, weakest
// to worst. Every one of them is hunting the same warrant you are.
// pattern: the intent cycle the player can read and counter. phaseAt: the
// health fraction where the boss enrages and its pattern tightens.
export const BOSSES = [
  {
    id: "bajaj-bandit", name: "BAJAJ BANDIT", title: "three wheels, zero mercy",
    district: "Blok M", hp: 61, attack: 12, bounty: 60, tier: 1,
    pattern: ["attack", "attack", "jam"], phaseAt: 0.4,
    quip: "Meter running, hunter. So is your luck.",
    weakness: "ghost", rewardTier: 1,
  },
  {
    id: "kemang-kiosk", name: "KEMANG KIOSK", title: "sells umbrellas, buys souls",
    district: "Kemang", hp: 66, attack: 12, bounty: 68, tier: 1,
    pattern: ["jam", "attack"], phaseAt: 0.4,
    quip: "Rain or shine, hunter, you pay retail.",
    weakness: "chip", rewardTier: 1,
  },
  {
    id: "ojek-oracle", name: "OJEK ORACLE", title: "knows every shortcut",
    district: "Kuningan", hp: 70, attack: 13, bounty: 75, tier: 1,
    pattern: ["jam", "attack", "attack"], phaseAt: 0.4,
    quip: "I already took the toll road through your deck.",
    weakness: "chip", rewardTier: 1,
  },
  {
    id: "warung-widow", name: "WARUNG WIDOW", title: "serves coolant, collects hearts",
    district: "Tebet", hp: 78, attack: 13, bounty: 90, tier: 1,
    pattern: ["drain", "attack", "drain"], phaseAt: 0.45,
    quip: "Sit down, dear. The bill is your heartbeat.",
    weakness: "blood", rewardTier: 1,
  },
  {
    id: "menteng-mannequin", name: "MENTENG MANNEQUIN", title: "tailored in chrome and spite",
    district: "Menteng", hp: 84, attack: 14, bounty: 100, tier: 1,
    pattern: ["drain", "jam", "attack"], phaseAt: 0.45,
    quip: "This season, hunter, you are out of fashion.",
    weakness: "blood", rewardTier: 1,
  },
  {
    id: "kopaja-king", name: "KOPAJA KING", title: "last bus to nowhere",
    district: "Cawang", hp: 90, attack: 14, bounty: 110, tier: 2,
    pattern: ["attack", "charge", "attack"], phaseAt: 0.45,
    quip: "Exact change only. Your life is not exact.",
    weakness: "volt", rewardTier: 1,
  },
  {
    id: "glodok-golem", name: "GLODOK GOLEM", title: "built from unsold electronics",
    district: "Glodok", hp: 96, attack: 14, bounty: 122, tier: 2,
    pattern: ["charge", "attack", "jam"], phaseAt: 0.45,
    quip: "Warranty void. Hunter void. Everything void.",
    weakness: "volt", rewardTier: 2,
  },
  {
    id: "satpam-saint", name: "SATPAM SAINT", title: "the gate is closed forever",
    district: "Sudirman", hp: 102, attack: 15, bounty: 135, tier: 2,
    pattern: ["attack", "attack", "charge", "jam"], phaseAt: 0.5,
    quip: "Visitor card? No. Warrant card? Also no.",
    weakness: "ghost", rewardTier: 2,
  },
  {
    id: "dukun-download", name: "DUKUN DOWNLOAD", title: "curses at broadband speed",
    district: "Depok Edge", hp: 110, attack: 15, bounty: 160, tier: 2,
    pattern: ["jam", "drain", "attack", "jam"], phaseAt: 0.5,
    quip: "Your aura has a firmware update pending.",
    weakness: "chip", rewardTier: 2,
  },
  {
    id: "ancol-animatronic", name: "ANCOL ANIMATRONIC", title: "the theme park remembers you",
    district: "Ancol", hp: 118, attack: 16, bounty: 178, tier: 2,
    pattern: ["attack", "drain", "charge"], phaseAt: 0.5,
    quip: "The Ferris wheel turns. So does the knife.",
    weakness: "ghost", rewardTier: 2,
  },
  {
    id: "monas-mourner", name: "MONAS MOURNER", title: "weeps neon over the square",
    district: "Merdeka Square", hp: 125, attack: 16, bounty: 195, tier: 2,
    pattern: ["charge", "attack", "drain", "attack"], phaseAt: 0.5,
    quip: "The flame remembers every hunter. Briefly.",
    weakness: "volt", rewardTier: 2,
  },
  {
    id: "harbour-hag", name: "HARBOUR HAG", title: "tides in, hunters out",
    district: "Sunda Kelapa", hp: 136, attack: 17, bounty: 230, tier: 3,
    pattern: ["drain", "attack", "charge", "drain"], phaseAt: 0.5,
    quip: "The sea keeps what the city cannot pay for.",
    weakness: "blood", rewardTier: 2,
  },
  {
    id: "ragunan-rhino", name: "RAGUNAN RHINO", title: "two tons of ticketed fury",
    district: "Ragunan", hp: 143, attack: 18, bounty: 255, tier: 3,
    pattern: ["charge", "charge", "attack", "drain"], phaseAt: 0.55,
    quip: "No feeding the exhibits. I feed on hunters.",
    weakness: "volt", rewardTier: 3,
  },
  {
    id: "senayan-siren", name: "SENAYAN SIREN", title: "sings in shopping-mall reverb",
    district: "Senayan", hp: 151, attack: 18, bounty: 280, tier: 3,
    pattern: ["jam", "attack", "jam", "charge"], phaseAt: 0.55,
    quip: "Sale ends tonight. So do you, darling.",
    weakness: "chip", rewardTier: 3,
  },
  {
    id: "toll-titan", name: "TOLL TITAN", title: "every gate, every price",
    district: "Inner Ring Road", hp: 168, attack: 19, bounty: 340, tier: 3,
    pattern: ["charge", "attack", "attack", "charge"], phaseAt: 0.55,
    quip: "Balance insufficient. Hunter insufficient.",
    weakness: "volt", rewardTier: 3,
  },
  {
    id: "scbd-specter", name: "SCBD SPECTER", title: "haunts the skybridge boardrooms",
    district: "SCBD", hp: 178, attack: 20, bounty: 380, tier: 3,
    pattern: ["jam", "charge", "drain", "attack", "charge"], phaseAt: 0.6,
    quip: "Your warrant has been downsized, hunter.",
    weakness: "chip", rewardTier: 3,
  },
  {
    id: "kota-tua-kaiser", name: "KOTA TUA KAISER", title: "colonial chrome, modern cruelty",
    district: "Kota Tua", hp: 188, attack: 20, bounty: 420, tier: 3,
    pattern: ["attack", "drain", "jam", "charge", "attack"], phaseAt: 0.6,
    quip: "Three centuries I have waited at this table.",
    weakness: "ghost", rewardTier: 3,
  },
  {
    id: "angkot-avenger", name: "ANGKOT AVENGER", title: "stops for nobody, ever",
    district: "Cawang", hp: 64, attack: 12, bounty: 64, tier: 1,
    pattern: ["attack", "jam", "attack"], phaseAt: 0.4,
    quip: "Exact fare, hunter. Your life is not exact.",
    weakness: "ghost", rewardTier: 1,
  },
  {
    id: "pulsa-pirate", name: "PULSA PIRATE", title: "steals credit, sells it back",
    district: "Blok M", hp: 68, attack: 12, bounty: 72, tier: 1,
    pattern: ["jam", "jam", "attack"], phaseAt: 0.4,
    quip: "Your balance is insufficient for this duel.",
    weakness: "chip", rewardTier: 1,
  },
  {
    id: "parking-warden", name: "PARKING WARDEN", title: "the whistle of doom",
    district: "Senayan", hp: 73, attack: 13, bounty: 82, tier: 1,
    pattern: ["attack", "attack", "drain"], phaseAt: 0.42,
    quip: "You parked your luck in my spot, hunter.",
    weakness: "blood", rewardTier: 1,
  },
  {
    id: "banjir-brute", name: "BANJIR BRUTE", title: "floodwater with fists",
    district: "Kampung Melayu", hp: 79, attack: 13, bounty: 95, tier: 1,
    pattern: ["drain", "attack", "attack"], phaseAt: 0.42,
    quip: "The river rises. So does your bill.",
    weakness: "blood", rewardTier: 1,
  },
  {
    id: "krl-conductor", name: "KRL CONDUCTOR", title: "last train, no refunds",
    district: "Manggarai", hp: 84, attack: 14, bounty: 105, tier: 1,
    pattern: ["charge", "attack", "jam"], phaseAt: 0.45,
    quip: "Mind the gap between you and surviving.",
    weakness: "volt", rewardTier: 1,
  },
  {
    id: "monas-mascot", name: "MONAS MASCOT", title: "smiles for the tourists",
    district: "Merdeka Square", hp: 88, attack: 14, bounty: 115, tier: 2,
    pattern: ["attack", "charge", "attack"], phaseAt: 0.45,
    quip: "Photo with the mascot costs one hunter.",
    weakness: "volt", rewardTier: 1,
  },
  {
    id: "pasar-pickpocket", name: "PASAR PICKPOCKET", title: "your deck, lighter now",
    district: "Tanah Abang", hp: 94, attack: 14, bounty: 128, tier: 2,
    pattern: ["jam", "attack", "drain", "jam"], phaseAt: 0.45,
    quip: "Nice hand. Shame if the market took it.",
    weakness: "chip", rewardTier: 2,
  },
  {
    id: "flyover-falcon", name: "FLYOVER FALCON", title: "stoops from the Semanggi stack",
    district: "Semanggi", hp: 100, attack: 15, bounty: 142, tier: 2,
    pattern: ["charge", "attack", "attack"], phaseAt: 0.48,
    quip: "From up here, every hunter looks like prey.",
    weakness: "ghost", rewardTier: 2,
  },
  {
    id: "ancol-kraken", name: "ANCOL KRAKEN", title: "eight arms, one warrant",
    district: "Ancol", hp: 108, attack: 15, bounty: 158, tier: 2,
    pattern: ["drain", "charge", "attack", "drain"], phaseAt: 0.5,
    quip: "The bay always collects, hunter.",
    weakness: "blood", rewardTier: 2,
  },
  {
    id: "blokm-baron", name: "BLOK M BARON", title: "owns the terminal, rents the rain",
    district: "Blok M", hp: 114, attack: 16, bounty: 172, tier: 2,
    pattern: ["jam", "charge", "attack", "jam"], phaseAt: 0.5,
    quip: "Every route in this city pays me first.",
    weakness: "chip", rewardTier: 2,
  },
  {
    id: "kemang-duchess", name: "KEMANG DUCHESS", title: "brunch, then bloodshed",
    district: "Kemang", hp: 121, attack: 16, bounty: 188, tier: 2,
    pattern: ["drain", "jam", "attack", "charge"], phaseAt: 0.5,
    quip: "Darling, your warrant clashes with my table.",
    weakness: "blood", rewardTier: 2,
  },
  {
    id: "tebet-tinkerer", name: "TEBET TINKERER", title: "repairs hunters into furniture",
    district: "Tebet", hp: 128, attack: 17, bounty: 205, tier: 2,
    pattern: ["attack", "jam", "charge", "attack"], phaseAt: 0.5,
    quip: "Hold still. This upgrade is permanent.",
    weakness: "ghost", rewardTier: 2,
  },
  {
    id: "sudirman-shark", name: "SUDIRMAN SHARK", title: "circles the office towers",
    district: "Sudirman", hp: 135, attack: 17, bounty: 225, tier: 3,
    pattern: ["charge", "attack", "drain", "attack"], phaseAt: 0.52,
    quip: "Quarterly earnings: one hunter, liquidated.",
    weakness: "volt", rewardTier: 2,
  },
  {
    id: "kuningan-mantis", name: "KUNINGAN MANTIS", title: "prays, then strikes",
    district: "Kuningan", hp: 142, attack: 18, bounty: 248, tier: 3,
    pattern: ["attack", "charge", "jam", "charge"], phaseAt: 0.55,
    quip: "Patience is just hunger with manners.",
    weakness: "volt", rewardTier: 3,
  },
  {
    id: "glodok-dragon", name: "GLODOK DRAGON", title: "hoards unsold electronics",
    district: "Glodok", hp: 149, attack: 18, bounty: 270, tier: 3,
    pattern: ["charge", "jam", "attack", "charge"], phaseAt: 0.55,
    quip: "Every circuit in Glodok bows to me.",
    weakness: "chip", rewardTier: 3,
  },
  {
    id: "harbour-leviathan", name: "HARBOUR LEVIATHAN", title: "the tide has teeth",
    district: "Sunda Kelapa", hp: 158, attack: 19, bounty: 300, tier: 3,
    pattern: ["drain", "attack", "charge", "drain"], phaseAt: 0.55,
    quip: "Ships sink. Hunters sink faster.",
    weakness: "blood", rewardTier: 3,
  },
  {
    id: "monorail-revenant", name: "MONORAIL REVENANT", title: "the line that never opened",
    district: "Rasuna Said", hp: 172, attack: 20, bounty: 360, tier: 3,
    pattern: ["jam", "charge", "attack", "jam", "charge"], phaseAt: 0.58,
    quip: "I waited twenty years for a passenger like you.",
    weakness: "ghost", rewardTier: 3,
  },
  {
    id: "sultan-herald", name: "THE SULTAN'S HERALD", title: "reads your name last",
    district: "Rooftop of Rooftops", hp: 196, attack: 20, bounty: 460, tier: 3,
    pattern: ["charge", "drain", "jam", "attack", "charge"], phaseAt: 0.6,
    quip: "The Sultan has seen your hand. He is amused.",
    weakness: "chip", rewardTier: 3,
  },
  {
    id: "neon-sultan", name: "THE NEON SULTAN", title: "owner of every warrant in Jakarta",
    district: "Rooftop of Rooftops", hp: 218, attack: 21, bounty: 600, tier: 3,
    pattern: ["charge", "jam", "drain", "attack", "attack"], phaseAt: 0.6,
    quip: "Hunter, your own name is the final warrant.",
    weakness: "blood", rewardTier: 3,
  },
];

export function bossById(id) {
  for (const boss of BOSSES) {
    if (boss.id === id) return boss;
  }
  return BOSSES[0];
}

export function bossesOfTier(tier) {
  return BOSSES.filter((boss) => boss.tier === tier);
}

export function ladderForRun(rng, length) {
  // A run climbs the ladder: early bosses first, the Sultan always last.
  // Picks are spread across the roster and always unique, so a mode that
  // promises N bosses really fields N bosses.
  const pool = BOSSES.slice(0, BOSSES.length - 1)
    .sort((a, b) => a.hp - b.hp);
  const picked = [];
  const slots = Math.max(1, length - 1);
  const step = pool.length / slots;
  for (let i = 0; i < slots; i += 1) {
    const base = Math.min(pool.length - 1, Math.floor(i * step));
    const jitter = Math.floor(rng() * 2);
    let index = Math.min(pool.length - 1, base + jitter);
    while (picked.includes(pool[index]) && index < pool.length - 1) index += 1;
    while (picked.includes(pool[index]) && index > 0) index -= 1;
    if (!picked.includes(pool[index])) picked.push(pool[index]);
  }
  picked.push(BOSSES[BOSSES.length - 1]);
  return picked;
}
