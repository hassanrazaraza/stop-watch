var minutes = 0;
var seconds = 0;
var milliseconds = 0;
var interval = null;
var isRunning = false;

var display = document.getElementById("display");
var startBtn = document.getElementById("startBtn");
var pauseBtn = document.getElementById("pauseBtn");
var resetBtn = document.getElementById("resetBtn");
var modeToggle = document.getElementById("modeToggle");

function updateDisplay() {
  var m = minutes < 10 ? "0" + minutes : minutes;
  var s = seconds < 10 ? "0" + seconds : seconds;
  var ms =
    milliseconds < 100
      ? milliseconds.toString().padStart(3, "0")
      : milliseconds;
  display.textContent = m + " : " + s + " : " + ms;
}

function startTimer() {
  if (!isRunning) {
    isRunning = true;
    interval = setInterval(function () {
      milliseconds += 10;

      if (milliseconds === 1000) {
        milliseconds = 0;
        seconds++;
      }

      if (seconds === 60) {
        seconds = 0;
        minutes++;
      }

      updateDisplay();
    }, 10);
  }
}

function pauseTimer() {
  clearInterval(interval);
  isRunning = false;
}

function resetTimer() {
  clearInterval(interval);
  isRunning = false;
  minutes = 0;
  seconds = 0;
  milliseconds = 0;
  updateDisplay();
}

startBtn.addEventListener("click", startTimer);
pauseBtn.addEventListener("click", pauseTimer);
resetBtn.addEventListener("click", resetTimer);

modeToggle.addEventListener("click", function () {
  document.body.classList.toggle("dark-mode");
  document.body.classList.toggle("light-mode");

  if (document.body.classList.contains("dark-mode")) {
    modeToggle.textContent = "☀️";
  } else {
    modeToggle.textContent = "🌙";
  }
});
