const title = "Fredy 🎨";
let currentTitle = "";
let letterIndex = 0;

function animateTitle() {
  if (letterIndex < title.length) {
    currentTitle += title.charAt(letterIndex);
    document.title = currentTitle + "_";
    letterIndex++;
    setTimeout(animateTitle, 100);
  } else {
    document.title = title;
  }
}

function startFunAnimation() {
  currentTitle = "";
  letterIndex = 0;
  animateTitle();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", startFunAnimation);
} else {
  startFunAnimation();
}

setInterval(startFunAnimation, 3500);
