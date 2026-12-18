// inputKeys.js - keyboard play: 1-6 play a card, B bank, P push, E end.
export function bindKeyboard(handlers) {
  window.addEventListener("keydown", (event) => {
    if (event.repeat) return;
    const key = event.key.toLowerCase();
    if (key >= "1" && key <= "9") {
      handlers.playIndex(Number(key) - 1);
    } else if (key === "b") {
      handlers.bank();
    } else if (key === "p") {
      handlers.push();
    } else if (key === "e" || key === " ") {
      event.preventDefault();
      handlers.endTurn();
    } else if (key === "enter") {
      handlers.confirm();
    } else if (key === "m") {
      handlers.toggleMute();
    }
  });
}

export function fitStageToWindow() {
  const stage = document.getElementById("stage");
  if (!stage) return;
  const scale = Math.min(window.innerWidth / 1280, window.innerHeight / 720, 1.4);
  stage.style.transform = `scale(${scale})`;
  stage.style.marginTop = `${Math.max(0, (window.innerHeight - 720 * scale) / 2)}px`;
}

export function watchResize() {
  window.addEventListener("resize", fitStageToWindow);
  fitStageToWindow();
}
