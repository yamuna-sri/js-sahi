# Notes: Python vs JavaScript

## Day 1

### Variables
- In Python I just write `x = 5`.
- In JavaScript I must write `let` or `const` first.
- `let` is for values that will change.
- `const` is for values that will not be reassigned. I use `const` by default.

### Comparing values
- `==` changes the type before comparing, so `5 == "5"` is true.
- `===` checks the value and the type, so `5 === "5"` is false.
- I should always use `===`.

### Printing and symbols
- Python uses `print()`. JavaScript uses `console.log()`.
- Comments: Python uses `#`. JavaScript uses `//`.
- JavaScript statements end with a semicolon `;`.

### Blocks and conditions
- Python uses indentation and a colon `:`.
- JavaScript uses curly braces `{ }` and brackets `( )` around conditions.
- `elif` in Python is `else if` in JavaScript.
- `and`, `or`, `not` in Python are `&&`, `||`, `!` in JavaScript.

### Loops
- Python: `for i in range(1, 101):`
- JavaScript: `for (let i = 1; i <= 100; i++) { }`
- A JS loop has 3 parts: start, keep going while, and step.

### Functions
- Python: `def is_prime(n):`
- JavaScript: `function isPrime(n) { }`
- `return` sends back the answer and stops the function immediately.
- JavaScript names use camelCase (`isPrime`), Python uses snake_case (`is_prime`).
- Capital letters matter: `isPrime` and `isprime` are different names.

### Arrays
- A Python list is a JavaScript array.
- `len(nums)` in Python is `nums.length` in JavaScript (no brackets).
- Index starts at 0 in both languages.

### Maths
- Python: `math.sqrt(n)` after `import math`.
- JavaScript: `Math.sqrt(n)`, with no import needed.
- `Math.min()` and `Math.max()` give the smaller and bigger number.

### reduce
- JavaScript has no built-in `sum()`, so I used `reduce`.
- `reduce` goes through an array and gives back one value.
- It needs a starting value (0 for sum, first item for min and max).
- Whatever I `return` inside becomes `total` for the next round.

### Recursion
- A recursive function calls itself.
- It needs a base case to stop, or it will crash.
- Fibonacci with recursion is slow for big numbers. The loop is faster.

### Things that surprised me
- An empty array `[]` is true in JavaScript, but false in Python.
- `null` and `undefined` are two different "empty" values. Python only has `None`.
- Forgetting to save a file in VS Code runs the old code.

### Git habits
- The loop is: `git status`, `git add`, `git diff --staged`, `git commit`, `git push`.
- Commit messages look like `feat: message`.
- Never commit code that does not run.