const suki = document.getElementById("suki-wrapper");

// track mouse and timers
let lastX = 0;
let lastY = 0;
let holdTimer;
let pinkTimer;
let calmTimer;
let lonelyTimer;
let releasePauseTimer;
let canReact = true;

// shift Suki's colour class
function changeMood(newColour) {
  suki.classList.remove("green", "orange", "yellow", "blue", "pink", "purple");
  suki.classList.add(newColour);
}

// green after 25 sec of calm
function scheduleCalm() {
  clearTimeout(calmTimer);
  calmTimer = setTimeout(function () {
    changeMood("green");
  }, 25000);
}

// blue after 3 min of no interaction
function resetLonelyTimer() {
  clearTimeout(lonelyTimer);
  lonelyTimer = setTimeout(function () {
    changeMood("blue");
  }, 180000);
}

// start idle timer on page load
resetLonelyTimer();

// hold click to warm (orange at 0.8s, pink 3sec)
suki.addEventListener("mousedown", function () {
  resetLonelyTimer();
  clearTimeout(calmTimer);
  clearTimeout(releasePauseTimer);
  canReact = true;

  holdTimer = setTimeout(function () {
    changeMood("orange");
  }, 800);

  pinkTimer = setTimeout(function () {
    changeMood("pink");
  }, 3000);
});

// release click: stop warming timers, restart lonely countdown
suki.addEventListener("mouseup", function () {
  clearTimeout(holdTimer);
  clearTimeout(pinkTimer);
  scheduleCalm();
  resetLonelyTimer();

  // pause mousemove reactions for 4 secs to prevent resets
  canReact = false;
  clearTimeout(releasePauseTimer);
  releasePauseTimer = setTimeout(function () {
    canReact = true;
  }, 4000);
});

// react to cursor speed
suki.addEventListener("mousemove", function (event) {
  const moveX = Math.abs(event.clientX - lastX);
  const moveY = Math.abs(event.clientY - lastY);
  const speed = moveX + moveY;

  lastX = event.clientX;
  lastY = event.clientY;

  resetLonelyTimer();

  if (!canReact || speed < 5) {
    return;
  }

  if (speed > 100) {
    // fast / frantic movement
    changeMood("purple");
    scheduleCalm();
  } else if (speed > 35) {
    // energetic / medium movement
    changeMood("yellow");
    scheduleCalm();
  } else {
    // slow movement
    changeMood("green");
  }

  canReact = false;
  setTimeout(function () {
    canReact = true;
  }, 3000);
});
