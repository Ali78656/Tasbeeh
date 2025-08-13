// DOM references
const increaseBtn = document.querySelector(".increase");
const decreaseBtn = document.querySelector(".decrease");
const resetBtn = document.querySelector(".reset");
const value = document.querySelector(".value");

let counter = 0;

const updateDisplay = () => {
  value.textContent = counter;
  if (counter > 0) {
    value.style.color = "#22c55e"; // green
  } else if (counter < 0) {
    value.style.color = "#ef4444"; // red
  } else {
    value.style.color = "inherit";
  }
};

const increase = () => {
  counter++;
  updateDisplay();
};
const decrease = () => {
  counter--;
  updateDisplay();
};
const reset = () => {
  counter = 0;
  updateDisplay();
};

increaseBtn.addEventListener("click", increase);
decreaseBtn.addEventListener("click", decrease);
resetBtn.addEventListener("click", reset);

// Keyboard shortcuts: Up/+ to increase, Down/- to decrease, R to reset
document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowUp" || e.key === "+" || e.key === "=") increase();
  if (e.key === "ArrowDown" || e.key === "-" || e.key === "_") decrease();
  if (e.key.toLowerCase() === "r") reset();
});

// Initial paint
updateDisplay();
