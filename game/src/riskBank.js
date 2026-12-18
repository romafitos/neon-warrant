// riskBank.js - the bank-or-bust heart of NEON WARRANT.
// Cards earn PENDING bounty. The MULTIPLIER grows with combos and with
// every PUSH (ending a turn unbanked). BANK converts pending x multiplier
// into score and a little healing, then resets the multiplier. Taking a
// heavy hit while holding a big pending pot BUSTS it: the pot is lost.
export const BUST_THRESHOLD = 14;

export function createPot(startMult) {
  return { pending: 0, multiplier: startMult || 1, peakPending: 0, pushes: 0 };
}

export function addPending(pot, amount) {
  pot.pending += Math.max(0, Math.round(amount));
  if (pot.pending > pot.peakPending) pot.peakPending = pot.pending;
  return pot.pending;
}

export function raiseMultiplier(pot, by, cap) {
  const before = pot.multiplier;
  pot.multiplier = Math.min(cap, pot.multiplier + by);
  return pot.multiplier - before;
}

export function bankValue(pot) {
  return pot.pending * pot.multiplier;
}

export function bankPot(pot, startMult) {
  const value = bankValue(pot);
  const result = { value, pending: pot.pending, multiplier: pot.multiplier };
  pot.pending = 0;
  pot.multiplier = startMult || 1;
  return result;
}

export function pushPot(pot, cap) {
  pot.pushes += 1;
  const raised = raiseMultiplier(pot, 1, cap);
  return { raised, multiplier: pot.multiplier, atCap: pot.multiplier >= cap };
}

// A bust only threatens a pot worth losing, and only on a heavy hit that
// got past the shield. Returns what was lost (0 when the pot survives).
export function bustCheck(pot, damageThroughShield, keepFraction) {
  if (pot.pending < 25) return 0;
  if (damageThroughShield < BUST_THRESHOLD) return 0;
  const keep = Math.floor(pot.pending * (keepFraction || 0));
  const lost = pot.pending - keep;
  pot.pending = keep;
  pot.multiplier = 1;
  return lost;
}

export function riskLabel(pot) {
  if (pot.pending === 0) return "pot empty — play cards to fill it";
  if (pot.pending < 25) return "small pot — safe from a bust";
  if (pot.multiplier >= 6) return "HUGE multiplier — bank before it breaks!";
  if (pot.pending >= 80) return "fat pot — one heavy hit busts it";
  return "pot at risk — bank it or push your luck";
}

export function pushAdvice(pot, intent) {
  if (pot.pending === 0) return "Nothing to bank yet.";
  if (intent && intent.kind === "charge") {
    return "A blast is charging. Banking now is the coward's genius move.";
  }
  if (pot.multiplier >= 5) return `Banking pays ${bankValue(pot)}. Pushing risks it all.`;
  return `Bank for ${bankValue(pot)}, or push to x${pot.multiplier + 1} and dare the boss.`;
}
