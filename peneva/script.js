const suki = document.getElementById("suki-wrapper");

let holdTimer;
let pinkTimer;
let lonelyTimer;

// shift Suki's colour class
function changeMood(newColour) {
  suki.classList.remove("green", "orange", "yellow", "blue", "pink", "purple");
  suki.classList.add(newColour);
}

// drift to lonely blue after 3 minutes of no interaction
function resetLonelyTimer() {
  clearTimeout(lonelyTimer);
  lonelyTimer = setTimeout(function () {
    changeMood("blue");
  }, 180000);
}

// start idle timer on page load
resetLonelyTimer();

// hold click to warm Suki (orange at 0.8s, pink at 3s)
suki.addEventListener("mousedown", function () {
  resetLonelyTimer();

  holdTimer = setTimeout(function () {
    changeMood("orange");
  }, 800);

  pinkTimer = setTimeout(function () {
    changeMood("pink");
  }, 3000);
});

// release click: stop warming timers and restart lonely countdown
suki.addEventListener("mouseup", function () {
  clearTimeout(holdTimer);
  clearTimeout(pinkTimer);
  resetLonelyTimer();
});