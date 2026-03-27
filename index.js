const prompt = require("prompt")
const calculator = require("./app/calculator");

console.log(
  "Calculator\n===\n\n" +
  "Enter an expression to calculate - e.g. '/ 6 + 1 1'.\n\n" +
  "Enter 'exit' to quit.\n\n"
);

function calculateUserInput() {
  // Simple REPL loop using the `prompt` package.
  prompt.get("expression", function(err, result) {
    if (err) {
      console.error(err);
      process.exitCode = 1;
      return;
    }

    const expression = String(result && result.expression ? result.expression : "").trim();
    if (expression.length === 0) {
      calculateUserInput();
      return;
    }

    if (expression.toLowerCase() === "exit") {
      return;
    }

    try {
      console.log(calculator.calculate(expression));
    } catch (e) {
      // Keep the REPL alive on invalid input (missing operands, bad tokens, etc.).
      console.error(e && e.message ? e.message : e);
    }

    calculateUserInput();
  });
}

calculateUserInput();

