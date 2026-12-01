(() => {
  const display = document.querySelector("#display");
  const keys = document.querySelector(".keys");
  const clearButton = document.querySelector('[data-action="clear"]');
  const operatorButtons = [...document.querySelectorAll("[data-operator]")];

  let current = "0";
  let accumulator = null;
  let pendingOperator = null;
  let waitingForOperand = false;
  let repeatOperator = null;
  let repeatOperand = null;

  const value = () => Number(current);

  function formatResult(number) {
    if (!Number.isFinite(number)) {
      current = "Error";
      accumulator = null;
      pendingOperator = null;
      waitingForOperand = true;
      repeatOperator = null;
      repeatOperand = null;
      return;
    }

    const rounded = Number(number.toPrecision(10));
    current = String(rounded);
  }

  function render() {
    display.textContent = current;
    clearButton.textContent = current === "0" && !waitingForOperand ? "AC" : "C";
    clearButton.setAttribute(
      "aria-label",
      clearButton.textContent === "AC" ? "All clear" : "Clear"
    );
    operatorButtons.forEach((button) => {
      const selected = button.dataset.operator === pendingOperator && waitingForOperand;
      button.classList.toggle("is-selected", selected);
      button.setAttribute("aria-pressed", String(selected));
    });
  }

  function calculate(left, right, operator) {
    switch (operator) {
      case "+": return left + right;
      case "-": return left - right;
      case "*": return left * right;
      case "/": return right === 0 ? NaN : left / right;
      default: return right;
    }
  }

  function enterDigit(digit) {
    if (current === "Error" || waitingForOperand) {
      current = digit;
      waitingForOperand = false;
      if (current === digit && pendingOperator === null) {
        accumulator = null;
      }
    } else if (current.replace("-", "").replace(".", "").length < 9) {
      current = current === "0" ? digit : current + digit;
    }
    repeatOperator = null;
    repeatOperand = null;
    render();
  }

  function enterDecimal() {
    if (current === "Error" || waitingForOperand) {
      current = "0.";
      waitingForOperand = false;
      if (pendingOperator === null) accumulator = null;
    } else if (!current.includes(".")) {
      current += ".";
    }
    repeatOperator = null;
    repeatOperand = null;
    render();
  }

  function chooseOperator(operator) {
    if (current === "Error") return;
    const input = value();

    if (pendingOperator && !waitingForOperand) {
      formatResult(calculate(accumulator, input, pendingOperator));
    } else if (accumulator === null || !pendingOperator) {
      accumulator = input;
    }

    pendingOperator = operator;
    waitingForOperand = true;
    repeatOperator = null;
    repeatOperand = null;
    render();
  }

  function equals() {
    if (current === "Error") return;

    if (pendingOperator) {
      const operator = pendingOperator;
      const right = waitingForOperand ? accumulator : value();
      const left = accumulator;
      formatResult(calculate(left, right, operator));
      accumulator = value();
      repeatOperator = operator;
      repeatOperand = right;
      pendingOperator = null;
      waitingForOperand = true;
    } else if (repeatOperator) {
      formatResult(calculate(value(), repeatOperand, repeatOperator));
      accumulator = value();
      waitingForOperand = true;
    }
    render();
  }

  function clear() {
    if (current === "0" && !waitingForOperand) {
      current = "0";
      accumulator = null;
      pendingOperator = null;
      repeatOperator = null;
      repeatOperand = null;
    } else {
      current = "0";
      waitingForOperand = false;
      repeatOperator = null;
      repeatOperand = null;
    }
    render();
  }

  function changeSign() {
    if (current !== "Error" && value() !== 0) {
      current = current.startsWith("-") ? current.slice(1) : "-" + current;
    }
    repeatOperator = null;
    repeatOperand = null;
    render();
  }

  function percent() {
    if (current === "Error") return;
    const input = value();
    const percentValue = accumulator !== null &&
      (pendingOperator === "+" || pendingOperator === "-")
      ? accumulator * input / 100
      : input / 100;
    formatResult(percentValue);
    waitingForOperand = false;
    repeatOperator = null;
    repeatOperand = null;
    render();
  }

  function backspace() {
    if (current === "Error" || waitingForOperand) return;
    current = current.length > 1
      ? current.slice(0, -1)
      : "0";
    if (current === "-") current = "0";
    repeatOperator = null;
    repeatOperand = null;
    render();
  }

  keys.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;

    if (button.dataset.digit !== undefined) enterDigit(button.dataset.digit);
    else if (button.dataset.operator) chooseOperator(button.dataset.operator);
    else {
      switch (button.dataset.action) {
        case "clear": clear(); break;
        case "sign": changeSign(); break;
        case "percent": percent(); break;
        case "decimal": enterDecimal(); break;
        case "equals": equals(); break;
      }
    }
  });

  document.addEventListener("keydown", (event) => {
    if (/^[0-9]$/.test(event.key)) {
      enterDigit(event.key);
    } else if (event.key === ".") {
      enterDecimal();
    } else if (["+", "-", "*", "/"].includes(event.key)) {
      chooseOperator(event.key);
    } else if (event.key === "Enter" || event.key === "=") {
      event.preventDefault();
      equals();
    } else if (event.key === "Escape" || event.key === "Delete") {
      clear();
    } else if (event.key === "Backspace") {
      backspace();
    } else if (event.key === "%") {
      percent();
    }
  });

  render();
})();
