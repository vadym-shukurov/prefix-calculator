exports.calculate = function(expression) {
  // This calculator evaluates a small, whitespace-tolerant prefix language.
  // Examples:
  // - "+ 3 4"         => 7
  // - "* + 3 4 5"     => 35
  // It also supports "compact" forms like "*3 2" or "/12 3".
  const input = String(expression);
  const tokens = [];
  const numberPattern = /^[+-]?((\d+(\.\d*)?)|(\.\d+))([eE][+-]?\d+)?/;
  let position = 0;
  let lastTokenType = null;
  let sawWhitespace = true;

  while (position < input.length) {
    const char = input[position];
    if (/\s/.test(char)) {
      sawWhitespace = true;
      position += 1;
      continue;
    }

    if (char === "*" || char === "/") {
      tokens.push(char);
      position += 1;
      lastTokenType = "operator";
      sawWhitespace = false;
      continue;
    }

    if (char === "+") {
      const nextChar = input[position + 1];
      // Disambiguation rule: after an operator and a whitespace boundary, "+<digit>"
      // is treated as a signed number rather than a "+" operator.
      if (nextChar && /[0-9.]/.test(nextChar) && lastTokenType === "operator" && sawWhitespace) {
        const match = input.slice(position).match(numberPattern);
        if (!match) {
          throw new Error("Invalid expression");
        }
        tokens.push(match[0]);
        position += match[0].length;
        lastTokenType = "number";
        sawWhitespace = false;
        continue;
      }
      tokens.push(char);
      position += 1;
      lastTokenType = "operator";
      sawWhitespace = false;
      continue;
    }

    if (char === "-") {
      const nextChar = input[position + 1];
      // "-" can be either:
      // - an operator token ("- 3 2")
      // - a unary sign in front of a number ("- -2 3", "*-2 3")
      if (nextChar && /[0-9.]/.test(nextChar) && (lastTokenType === "operator" || lastTokenType === null || sawWhitespace)) {
        const match = input.slice(position).match(numberPattern);
        if (!match) {
          throw new Error("Invalid expression");
        }
        tokens.push(match[0]);
        position += match[0].length;
        lastTokenType = "number";
        sawWhitespace = false;
        continue;
      }
      tokens.push(char);
      position += 1;
      lastTokenType = "operator";
      sawWhitespace = false;
      continue;
    }

    if (/[0-9.]/.test(char)) {
      const match = input.slice(position).match(numberPattern);
      if (!match) {
        throw new Error("Invalid expression");
      }
      tokens.push(match[0]);
      position += match[0].length;
      lastTokenType = "number";
      sawWhitespace = false;
      continue;
    }

    throw new Error("Invalid expression");
  }

  let index = 0;
  const operators = new Set(["+", "-", "*", "/"]);

  function parseExpression() {
    // Recursive descent over prefix tokens:
    // - if the next token is an operator, it consumes two expressions
    // - otherwise it must be a numeric literal
    if (index >= tokens.length) {
      throw new Error("Invalid expression");
    }

    const token = tokens[index++];
    if (operators.has(token)) {
      const left = parseExpression();
      const right = parseExpression();

      switch (token) {
        case "+":
          return left + right;
        case "-":
          return left - right;
        case "*":
          return left * right;
        case "/":
          return left / right;
        default:
          throw new Error("Unsupported operator");
      }
    }

    const value = Number(token);
    if (Number.isNaN(value)) {
      throw new Error("Invalid expression");
    }
    return value;
  }

  if (tokens.length === 0) {
    throw new Error("Empty expression");
  }

  const result = parseExpression();
  // Any remaining tokens mean the input had extra operands/operators.
  if (index < tokens.length) {
    throw new Error("Invalid expression");
  }
  return result;
}

