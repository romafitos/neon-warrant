// rngDeck.js - seeded randomness and the draw/discard deck cycle.
export function makeRng(seed) {
  let state = (seed >>> 0) || 0x9e3779b9;
  return function next() {
    state ^= state << 13;
    state ^= state >>> 17;
    state ^= state << 5;
    state >>>= 0;
    return state / 4294967296;
  };
}

export function seedFromClock() {
  const now = Date.now();
  return (now ^ (now >>> 16) ^ 0x51ab3) >>> 0;
}

export function shuffle(rng, list) {
  const copy = list.slice();
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    const held = copy[i];
    copy[i] = copy[j];
    copy[j] = held;
  }
  return copy;
}

export function pick(rng, list) {
  return list[Math.floor(rng() * list.length)];
}

export function pickMany(rng, list, count) {
  return shuffle(rng, list).slice(0, count);
}

export class Deck {
  constructor(rng, cardIds) {
    this.rng = rng;
    this.drawPile = shuffle(rng, cardIds);
    this.discardPile = [];
    this.exhausted = [];
  }

  get drawCount() {
    return this.drawPile.length;
  }

  get discardCount() {
    return this.discardPile.length;
  }

  get totalCount() {
    return this.drawPile.length + this.discardPile.length + this.exhausted.length;
  }

  reshuffleIfNeeded() {
    if (this.drawPile.length > 0) return false;
    if (this.discardPile.length === 0) return false;
    this.drawPile = shuffle(this.rng, this.discardPile);
    this.discardPile = [];
    return true;
  }

  drawOne() {
    this.reshuffleIfNeeded();
    if (this.drawPile.length === 0) return null;
    return this.drawPile.pop();
  }

  drawMany(count) {
    const drawn = [];
    for (let i = 0; i < count; i += 1) {
      const cardId = this.drawOne();
      if (cardId === null) break;
      drawn.push(cardId);
    }
    return drawn;
  }

  discard(cardId) {
    this.discardPile.push(cardId);
  }

  discardMany(cardIds) {
    for (const cardId of cardIds) this.discard(cardId);
  }

  addCard(cardId) {
    // Rewards slip into the discard pile and cycle in next shuffle.
    this.discardPile.push(cardId);
  }

  peekTop(count) {
    return this.drawPile.slice(-count).reverse();
  }
}

export function sortHandForDisplay(cards) {
  const suitOrder = { volt: 0, blood: 1, chip: 2, ghost: 3 };
  return cards.slice().sort((a, b) => {
    if (suitOrder[a.suit] !== suitOrder[b.suit]) {
      return suitOrder[a.suit] - suitOrder[b.suit];
    }
    return a.rank - b.rank;
  });
}
