const loadingbar_nokonntena = document.createElement("div");
const bar = document.createElement("div");
Object.assign(bar.style, {
  position: "fixed",
  top: "0",
  left: "0",
  width: "0%",
  height: "3px",
  backgroundColor: "#0072ff",
  zIndex: "99999",
  pointerEvents: "none",
  opacity: "1",
  transition: "width 0.2s ease, opacity 0.4s ease"
});
loadingbar_nokonntena.appendChild(bar)
document.addEventListener("DOMContentLoaded", () => {
  document.body.prepend(loadingbar_nokonntena);
});

let currentPercent = 0;
let isPageLoaded = false;

window.addEventListener("load", () => {
  isPageLoaded = true;
});

setTimeout(() => {
  isPageLoaded = true;
}, 5000);

const interval = setInterval(() => {
  if (isPageLoaded) {
    currentPercent += 10;
  } else if (currentPercent < 90) {
    currentPercent += Math.max(1, Math.floor((90 - currentPercent) / 10));
  }

  if (currentPercent >= 100) {
    currentPercent = 100;
    clearInterval(interval);

    setTimeout(() => {
      bar.style.opacity = "0";
      setTimeout(() => bar.remove(), 400);
    }, 200);
  }

  bar.style.width = currentPercent + "%";
}, 50);
