# Calculator (Prefix Notation)

A tiny Node.js command-line calculator that evaluates **prefix (Polish) notation** expressions.

Examples:
- `+ 3 4` → `7`
- `* + 3 4 5` → `35`
- `/ 6 + 1 1` → `3`

It also supports compact forms like `*3 2` and `/12 3`.

## Quick start

Install dependencies:

```bash
npm install
```

Run the interactive CLI:

```bash
npm start
```

Run tests:

```bash
npm test
```

## Expression format

### Operators

Supported operators:
- `+` addition
- `-` subtraction
- `*` multiplication
- `/` division

### Numbers

Supported number formats include:
- Integers: `42`, `-7`
- Decimals: `1.5`, `.5`, `5.`
- Scientific notation: `1e3`, `-2E2`, `-1e-2`

### Prefix notation (how to read it)

In prefix notation, the operator comes first and is followed by two operands.
Each operand can itself be another expression.

Example:

`- 3 * 4 5`

means:

\[
3 - (4 \times 5)
\]

### Whitespace and compact input

Whitespace is flexible:
- `+ 3 4`
- `+\t3\n4`
- `   *  3   2   `

Some inputs may be “compact” (no space after an operator):
- `*3 2` → `6`
- `/12 3` → `4`

## Error handling

- Empty input is ignored (you’ll be prompted again).
- Invalid expressions print an error message and the REPL continues.
- Type `exit` to quit.

## Project structure

- `index.js`: CLI / REPL loop
- `app/calculator.js`: tokenizer + prefix-expression evaluator
- `test/app.test.js`: Mocha test suite

