// dataBosses.js - 12 robot bosses across neon Jakarta, weakest to worst.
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
    id: "kopaja-king", name: "KOPAJA KING", title: "last bus to nowhere",
    district: "Cawang", hp: 90, attack: 14, bounty: 110, tier: 2,
    pattern: ["attack", "charge", "attack"], phaseAt: 0.45,
    quip: "Exact change only. Your life is not exact.",
    weakness: "volt", rewardTier: 1,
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
    id: "kota-tua-kaiser", name: "KOTA TUA KAISER", title: "colonial chrome, modern cruelty",
    district: "Kota Tua", hp: 188, attack: 20, bounty: 420, tier: 3,
    pattern: ["attack", "drain", "jam", "charge", "attack"], phaseAt: 0.6,
    quip: "Three centuries I have waited at this table.",
    weakness: "ghost", rewardTier: 3,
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
  const pool = BOSSES.slice(0, BOSSES.length - 1);
  const picked = [];
  const step = pool.length / Math.max(1, length - 1);
  for (let i = 0; i < length - 1; i += 1) {
    const base = Math.floor(i * step);
    const jitter = Math.floor(rng() * 2);
    let boss = pool[Math.min(pool.length - 1, base + jitter)];
    if (picked.includes(boss)) boss = pool[Math.min(pool.length - 1, base)];
    if (!picked.includes(boss)) picked.push(boss);
  }
  picked.push(BOSSES[BOSSES.length - 1]);
  return picked;
}
