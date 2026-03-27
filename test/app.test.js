var assert = require("assert");
var calculator = require("../app/calculator");

describe("Calculator", function() {
  it("returns zero", function() {
    let result = calculator.calculate("0");
    return assert.equal(result, 0);
  });

  it("handles a single positive literal", function() {
    let result = calculator.calculate("42");
    return assert.equal(result, 42);
  });

  it("handles a single negative literal", function() {
    let result = calculator.calculate("-7");
    return assert.equal(result, -7);
  });

  it("calculates addition", function() {
    let result = calculator.calculate("+ 3 4");
    return assert.equal(result, 3 + 4);
  });

  it("calculates subtraction and multiplication", function() {
    let result = calculator.calculate("- 3 * 4 5");
    return assert.equal(result, 3 - (4 * 5));  // -17
  });

  it("calculates addition and multiplication", function() {
    let result = calculator.calculate("* + 3 4 5");
    return assert.equal(result, (3 + 4) * 5);  // 35
  });

  it("calculates without space after operator", function() {
    let result = calculator.calculate("*3 2");
    return assert.equal(result, 6);
  });

  it("calculates with compact first operand", function() {
    let result = calculator.calculate("/12 3");
    return assert.equal(result, 4);
  });

  it("treats '-' as operator when separated", function() {
    let result = calculator.calculate("- 3 2");
    return assert.equal(result, 1);
  });

  it("treats '-' as unary sign when attached", function() {
    let result = calculator.calculate("- -2 3");
    return assert.equal(result, -5);
  });

  it("handles negative operand without space after operator", function() {
    let result = calculator.calculate("*-2 3");
    return assert.equal(result, -6);
  });

  it("handles nested negative operand", function() {
    let result = calculator.calculate("+ -2 * -3 4");
    return assert.equal(result, -14);
  });

  const positiveCases = [
    { expression: "+ 1 2", expected: 3 },
    { expression: "- 10 3", expected: 7 },
    { expression: "* 7 6", expected: 42 },
    { expression: "/ 8 2", expected: 4 },
    { expression: "/ 7 2", expected: 3.5 },
    { expression: "+ -5 8", expected: 3 },
    { expression: "- -5 -8", expected: 3 },
    { expression: "* -3 4", expected: -12 },
    { expression: "/ -9 3", expected: -3 },
    { expression: "+ 0 0", expected: 0 },
    { expression: "* 0 5", expected: 0 },
    { expression: "- 0 5", expected: -5 },
    { expression: "+ 1 * 2 3", expected: 7 },
    { expression: "- * 2 3 4", expected: 2 },
    { expression: "* + 1 2 + 3 4", expected: 21 },
    { expression: "+ * 2 3 * 4 5", expected: 26 },
    { expression: "/ + 8 2 * 2 5", expected: 1 },
    { expression: "- / 9 3 + 1 2", expected: 0 },
    { expression: "+ + + 1 2 3 4", expected: 10 },
    { expression: "* * 2 2 * 3 3", expected: 36 },
    { expression: "/ * 6 5 - 9 7", expected: 15 },
    { expression: "- + 1 2 + 3 4", expected: -4 },
    { expression: "+ / 8 4 / 9 3", expected: 5 },
    { expression: "* - 5 2 + 1 1", expected: 6 },
    { expression: "/ - 10 4 3", expected: 2 },
    { expression: "* + 1 * 2 3 - 10 4", expected: 42 },
    { expression: "/ + * 2 3 * 4 5 + 6 7", expected: 2 },
    { expression: "+ 1.5 2.25", expected: 3.75 },
    { expression: "* -1.5 2", expected: -3 },
    { expression: "/ 5 2", expected: 2.5 },
    { expression: "+3 4", expected: 7 },
    { expression: "*-2 3", expected: -6 },
    { expression: "/12 3", expected: 4 },
    { expression: "*+3 4 5", expected: 35 },
    { expression: "+\t3\n4", expected: 7 },
    { expression: "   *  3   2   ", expected: 6 },
    { expression: "+ .5 2", expected: 2.5 },
    { expression: "+ 5. 2", expected: 7 },
    { expression: "* 2. 3", expected: 6 },
    { expression: "+ 1e3 2", expected: 1002 },
    { expression: "* -2E2 3", expected: -600 },
    { expression: "+ -1e-2 0.1", expected: 0.09000000000000001 },
    { expression: "+ +2 3", expected: 5 },
    { expression: "+ + 2 3 4", expected: 9 },
    { expression: "*2+3 4", expected: 14 },
    { expression: "/6+1 2", expected: 2 },
    { expression: "--2 3", expected: -5 },
    { expression: "- -2 -3", expected: 1 },
    { expression: "+ 1000000000000000 1000000000000000", expected: 2000000000000000 },
    { expression: "+ 0.1 0.2", expected: 0.30000000000000004 }
  ];

  positiveCases.forEach(function(testCase) {
    it("calculates " + testCase.expression, function() {
      let result = calculator.calculate(testCase.expression);
      return assert.equal(result, testCase.expected);
    });
  });

  for (let i = 1; i <= 10; i += 1) {
    const expression = "+ " + i + " " + (i + 1);
    const expected = i + (i + 1);
    it("calculates " + expression, function() {
      let result = calculator.calculate(expression);
      return assert.equal(result, expected);
    });
  }

  for (let i = 1; i <= 10; i += 1) {
    const expression = "* " + i + " " + (i + 2);
    const expected = i * (i + 2);
    it("calculates " + expression, function() {
      let result = calculator.calculate(expression);
      return assert.equal(result, expected);
    });
  }

  for (let i = 1; i <= 10; i += 1) {
    const expression = "- * " + i + " 3 + " + i + " 1";
    const expected = (i * 3) - (i + 1);
    it("calculates " + expression, function() {
      let result = calculator.calculate(expression);
      return assert.equal(result, expected);
    });
  }

  for (let i = 1; i <= 10; i += 1) {
    const expression = "/ + " + i + " " + i + " * " + i + " 2";
    const expected = 1;
    it("calculates " + expression, function() {
      let result = calculator.calculate(expression);
      return assert.equal(result, expected);
    });
  }

  it("handles deep recursion", function() {
    let expression = "1";
    for (let i = 0; i < 100; i += 1) {
      expression = "+ " + expression + " 1";
    }
    let result = calculator.calculate(expression);
    return assert.equal(result, 101);
  });

  it("handles very deep recursion", function() {
    let expression = "1";
    for (let i = 0; i < 300; i += 1) {
      expression = "+ " + expression + " 1";
    }
    let result = calculator.calculate(expression);
    return assert.equal(result, 301);
  });

  it("handles division by zero", function() {
    let result = calculator.calculate("/ 5 0");
    return assert.equal(result, Infinity);
  });

  it("handles nested division by zero", function() {
    let result = calculator.calculate("/ 5 - 1 1");
    return assert.equal(result, Infinity);
  });

  it("throws on empty expression", function() {
    return assert.throws(function() {
      calculator.calculate("");
    }, /Empty expression/);
  });

  it("throws on whitespace-only expression", function() {
    return assert.throws(function() {
      calculator.calculate("   ");
    }, /Empty expression/);
  });

  it("throws on missing operand", function() {
    return assert.throws(function() {
      calculator.calculate("+ 1");
    }, /Invalid expression/);
  });

  it("throws on missing nested operand", function() {
    return assert.throws(function() {
      calculator.calculate("* + 1 2");
    }, /Invalid expression/);
  });

  it("throws on extra tokens", function() {
    return assert.throws(function() {
      calculator.calculate("+ 1 2 3");
    }, /Invalid expression/);
  });

  it("throws on invalid number", function() {
    return assert.throws(function() {
      calculator.calculate("+ 1 a");
    }, /Invalid expression/);
  });

  it("throws on invalid decimal", function() {
    return assert.throws(function() {
      calculator.calculate("+ 1..2 3");
    }, /Invalid expression/);
  });

  it("throws on trailing dot without digits in exponent", function() {
    return assert.throws(function() {
      calculator.calculate("+ 1e 2");
    }, /Invalid expression/);
  });

  it("throws on malformed exponent sign", function() {
    return assert.throws(function() {
      calculator.calculate("+ 1e+ 2");
    }, /Invalid expression/);
  });

  it("throws on malformed exponent digits", function() {
    return assert.throws(function() {
      calculator.calculate("+ 1e- 2");
    }, /Invalid expression/);
  });

  it("throws on invalid leading exponent", function() {
    return assert.throws(function() {
      calculator.calculate("+ e3 2");
    }, /Invalid expression/);
  });

  it("throws on double plus sign", function() {
    return assert.throws(function() {
      calculator.calculate("+ ++2 3");
    }, /Invalid expression/);
  });

  it("throws on mixed signs without operator", function() {
    return assert.throws(function() {
      calculator.calculate("+ -+2 3");
    }, /Invalid expression/);
  });

  it("throws on invalid symbol in number", function() {
    return assert.throws(function() {
      calculator.calculate("+ 2$ 3");
    }, /Invalid expression/);
  });

  it("throws on dangling operator in compact sequence", function() {
    return assert.throws(function() {
      calculator.calculate("*2+ 3");
    }, /Invalid expression/);
  });

  it("throws on compact chain missing operand", function() {
    return assert.throws(function() {
      calculator.calculate("+2*3");
    }, /Invalid expression/);
  });

  it("throws on ambiguous chained negatives without spacing", function() {
    return assert.throws(function() {
      calculator.calculate("--2-3");
    }, /Invalid expression/);
  });

  it("throws on unsupported operator token", function() {
    return assert.throws(function() {
      calculator.calculate("^ 2 3");
    }, /Invalid expression/);
  });

  it("throws on unexpected character", function() {
    return assert.throws(function() {
      calculator.calculate("@ 1 2");
    }, /Invalid expression/);
  });

  it("throws on empty parentheses", function() {
    return assert.throws(function() {
      calculator.calculate("() 1 2");
    }, /Invalid expression/);
  });
})

