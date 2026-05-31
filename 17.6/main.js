const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");

let currentInput = "";
let isCalculated = false; 

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const value = button.getAttribute("data-value");

    if (button.id === "clear") {
      currentInput = "";
      display.value = "";
      isCalculated = false;
      return;
    }

    if (button.id === "equals") {
      if (currentInput.trim() === "") return;
      calculateResult();
      return;
    }

    if (
      isCalculated &&
      button.classList.contains("number") &&
      button.id !== "clear"
    ) {
      currentInput = value;
      isCalculated = false;
    } else {
      currentInput += value;
      isCalculated = false;
    }

    display.value = currentInput;
  });
});

function calculateResult() {
  try {
    if (/\/0(?![.0-9])/.test(currentInput)) {
      display.value = "Lỗi: Chia cho 0";
      currentInput = "";
      isCalculated = true;
      return;
    }

    let formattedInput = currentInput;
    let result = eval(formattedInput);

    if (!isFinite(result) || isNaN(result)) {
      display.value = "Nhập không hợp lệ";
      currentInput = "";
    } else {
      result = parseFloat(result.toFixed(8));
      display.value = result;
      currentInput = result.toString();
    }
  } catch (error) {
    display.value = "Nhập không hợp lệ";
    currentInput = "";
  }
  isCalculated = true;
}
