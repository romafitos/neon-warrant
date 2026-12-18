// saveScore.js - the hunter's ledger: best bounty and hunts played,
// kept in localStorage when the browser allows it, memory otherwise.
const STORAGE_KEY = "neon-warrant-ledger-v1";
let memoryLedger = null;

function emptyLedger() {
  return { bestScore: 0, hunts: 0, victories: 0, bestGrade: "—", lastScore: 0 };
}

export function loadLedger() {
  if (memoryLedger) return memoryLedger;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    memoryLedger = raw ? { ...emptyLedger(), ...JSON.parse(raw) } : emptyLedger();
  } catch {
    memoryLedger = emptyLedger();
  }
  return memoryLedger;
}

function persistLedger() {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(memoryLedger));
  } catch {
    // Private mode or a locked-down host: the ledger lives in memory.
  }
}

export function recordRun(run, grade) {
  const ledger = loadLedger();
  ledger.hunts += 1;
  ledger.lastScore = run.score;
  if (run.victory) ledger.victories += 1;
  if (run.score > ledger.bestScore) {
    ledger.bestScore = run.score;
    ledger.bestGrade = grade;
  }
  persistLedger();
  return ledger;
}

export function ledgerLine() {
  const ledger = loadLedger();
  if (ledger.hunts === 0) return "First hunt tonight, hunter. Make it loud.";
  return `Ledger: best bounty ${ledger.bestScore} (grade ${ledger.bestGrade})`
    + ` · ${ledger.victories}/${ledger.hunts} hunts cleared`;
}
