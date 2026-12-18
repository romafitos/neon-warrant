// animations.js - floating numbers, toasts, confetti and neon rain.
const CONFETTI_COLORS = ["#ff2ea6", "#22e6ff", "#ffd23e", "#2eff8f", "#9b5cff", "#ffffff"];

export function floatNumber(text, x, y, color) {
  const layer = document.getElementById("fx-layer");
  if (!layer) return;
  const node = document.createElement("div");
  node.className = "float-num";
  node.textContent = text;
  node.style.left = `${x}px`;
  node.style.top = `${y}px`;
  node.style.color = color || "#ffd23e";
  layer.appendChild(node);
  window.setTimeout(() => node.remove(), 1100);
}

export function damageFloat(amount) {
  floatNumber(`-${amount}`, 880, 150, "#ff3b57");
}

export function healFloat(amount) {
  floatNumber(`+${amount} ❤`, 300, 470, "#2eff8f");
}

export function bountyFloat(amount) {
  floatNumber(`+${amount} 💰`, 560, 330, "#ffd23e");
}

export function toast(message) {
  const layer = document.getElementById("toast-layer");
  if (!layer) return;
  const node = document.createElement("div");
  node.className = "toast";
  node.textContent = message;
  layer.appendChild(node);
  window.setTimeout(() => node.remove(), 2600);
  while (layer.children.length > 3) layer.firstChild.remove();
}

export function shakeStage() {
  const stage = document.getElementById("stage");
  if (!stage) return;
  stage.classList.remove("shake");
  void stage.offsetWidth;
  stage.classList.add("shake");
}

export function confettiBurst(count) {
  const layer = document.getElementById("fx-layer");
  if (!layer) return;
  const total = count || 70;
  for (let i = 0; i < total; i += 1) {
    const bit = document.createElement("div");
    bit.className = "confetti-bit";
    bit.style.left = `${Math.random() * 1260}px`;
    bit.style.top = `${-30 - Math.random() * 160}px`;
    bit.style.background = CONFETTI_COLORS[i % CONFETTI_COLORS.length];
    bit.style.animationDelay = `${Math.random() * 0.7}s`;
    layer.appendChild(bit);
    window.setTimeout(() => bit.remove(), 3400);
  }
}

export function startRain() {
  const layer = document.getElementById("fx-layer");
  if (!layer || layer.dataset.rain === "on") return;
  layer.dataset.rain = "on";
  for (let i = 0; i < 26; i += 1) {
    const drop = document.createElement("div");
    drop.className = "rain-line";
    drop.style.left = `${Math.random() * 1280}px`;
    drop.style.top = `${Math.random() * -200}px`;
    drop.style.animationDelay = `${Math.random() * 0.9}s`;
    drop.style.opacity = String(0.35 + Math.random() * 0.5);
    layer.appendChild(drop);
  }
}

export function sparkBurst(x, y, count) {
  const layer = document.getElementById("fx-layer");
  if (!layer) return;
  const total = count || 18;
  for (let i = 0; i < total; i += 1) {
    const spark = document.createElement("div");
    spark.className = "confetti-bit";
    spark.style.left = `${x + (Math.random() - 0.5) * 220}px`;
    spark.style.top = `${y + (Math.random() - 0.5) * 60}px`;
    spark.style.width = "8px";
    spark.style.height = "8px";
    spark.style.borderRadius = "50%";
    spark.style.background = CONFETTI_COLORS[i % CONFETTI_COLORS.length];
    layer.appendChild(spark);
    window.setTimeout(() => spark.remove(), 2600);
  }
}

export function stopRain() {
  const layer = document.getElementById("fx-layer");
  if (!layer) return;
  layer.dataset.rain = "";
  for (const drop of layer.querySelectorAll(".rain-line")) drop.remove();
}
