const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");
const equals = document.getElementById("equals");
const clear = document.querySelector(".clear");

let currentInput = "";

buttons.forEach(button => {
  button.addEventListener("click", () => {
    const value = button.getAttribute("data-value");

    if(value) {
      currentInput += value;
      display.value = currentInput;
    }
  });
});

equals.addEventListener("click", () => {
  try {
    display.value = eval(currentInput);
    currentInput = display.value;
  } catch {
    display.value = "Error";
    currentInput = "";
  }
});

clear.addEventListener("click", () => {
  currentInput = "";
  display.value = "";
});
