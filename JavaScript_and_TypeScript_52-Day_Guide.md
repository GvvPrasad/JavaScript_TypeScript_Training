# JavaScript and TypeScript from Zero to Advanced: A 52-Day Guide

This guide takes you from never having written a line of code to writing typed, tested, asynchronous programs with confidence. You study one concept per day, about 45 to 60 minutes. Every day tells you what to type, run and check. Days 1 to 31 teach JavaScript, the language underneath everything. Days 32 to 46 teach TypeScript on top of it. Days 47 to 52 turn the skills into professional practice and two capstone projects.

## Read this first

**Assumptions**

- Runtime: Node.js 22 or newer (the current long-term-support line). Every example runs in the terminal, so you need no browser.
- TypeScript: version 5 or 6, always in strict mode. The examples were checked with TypeScript 6.0.
- Editor: Visual Studio Code, or any editor that shows TypeScript errors as you type.
- Scope: the language itself and the Node.js runtime. The browser DOM (pages, clicks, forms) is deliberately left out so that you learn the language first. It is the natural next step and is listed in the closing section.

**Setup (do this once, before Day 1)**

1. Install Node.js from nodejs.org and open a terminal.
2. Run `node --version` and `npm --version`. You should see version numbers.
3. Create a folder called js-course and open it in your editor.
4. In that folder run `npm init -y`, then `npm install --save-dev typescript`.
5. Run `npx tsc --version` and confirm it prints a version.

**How each day works**

1. **Concept description**: what it is, why it matters, where it fits.
2. **How we will learn it**: the steps for the day.
3. **Practice questions**: ordered from easy to hard. Write a prediction before you run anything.
4. **Answers**: solution code at the end of each day. Many questions have more than one correct solution, so compare behaviour, not exact text. Expected output appears in comments that start with an arrow.

**Ground rules**

- Type the code yourself rather than pasting it. Typing is how syntax sticks.
- Run JavaScript with `node file.js`. Files that use `import` and `export` should end in `.mjs`.
- Run TypeScript by checking and compiling with `npx tsc file.ts` and then `node file.js`. To only check types, use `npx tsc --noEmit --strict file.ts`.
- Before you run a line, say aloud what it will print. A wrong prediction is the fastest way to find a gap in your mental model.
- Words are defined the first time they appear. An **expression** is code that produces a value (`2 + 3`). A **statement** is code that performs an action (`if`, `for`, a declaration). A **runtime** is the program that executes your code (Node.js here).
- Answer blocks were executed with Node.js 22 and, for TypeScript, type-checked in strict mode and then run. If your output differs, re-read the day before assuming the guide is wrong, but do tell yourself exactly what differs.

**Course map**

- Module 1, Foundations: Days 1 to 8
- Module 2, Data and functions in depth: Days 9 to 16
- Module 3, The deeper language: Days 17 to 24
- Module 4, Asynchronous JavaScript and Node.js: Days 25 to 31
- Module 5, TypeScript fundamentals: Days 32 to 41
- Module 6, Advanced TypeScript: Days 42 to 46
- Module 7, Professional practice and capstones: Days 47 to 52
- Appendix A, practice method, interview explanations and free resources

---

## Module 1: Foundations

### Day 1: What JavaScript and TypeScript are, and your first program

**Concept description**

**JavaScript** is a programming language. Its official standard is called **ECMAScript**, and it runs in web browsers and in runtimes such as **Node.js**. **TypeScript** is JavaScript plus a type system. You write `.ts` files, the TypeScript compiler (`tsc`) checks them and then removes the types, leaving ordinary JavaScript. That last point matters for the whole course: types exist only while you write and compile, and they vanish at runtime. A program is a list of statements run top to bottom. `console.log(...)` prints values to the terminal. A **comment** (`// note` or `/* note */`) is ignored by the runtime. In **strict mode** (`'use strict'`, which modules and classes enable automatically) several silent mistakes become errors.

**How we will learn it**

1. Create hello.js, add one `console.log`, and run it with `node hello.js`.
2. Print several values in one call and read how Node separates them.
3. Try `console.table` and `console.error` and notice that errors go to a different stream.
4. Turn on strict mode and trigger an error on purpose.

**Practice questions**

1. (Easy) Print the text Hello, JavaScript.
2. (Easy) Print the version of Node.js that is running.
3. (Easy) Print the three values 1, true and 'text' with a single console.log call.
4. (Medium) Print an array of two objects as a table, and print a message to the error stream.
5. (Medium) Show that assigning to a variable that was never declared throws a ReferenceError in strict mode.

**Answers**

```js
// 1
console.log('Hello, JavaScript'); // -> Hello, JavaScript
// 2
console.log(process.version); // -> something like v22.x.x
// 3
console.log(1, true, 'text'); // -> 1 true text
// 4
console.table([{ name: 'Ada', age: 36 }, { name: 'Linus', age: 55 }]);
console.error('this goes to stderr, not stdout');
// 5  the function-level directive turns strict mode on for that function only
(function () {
  'use strict';
  try {
    notDeclared = 5;
  } catch (error) {
    console.log(error.name); // -> ReferenceError
  }
})();
```

---

### Day 2: Values, primitives and variables

**Concept description**

Every value has a type. JavaScript has seven **primitive** types: `string`, `number`, `bigint`, `boolean`, `undefined`, `null` and `symbol`. Everything else is an **object** (arrays, functions, dates and plain objects are all objects). The `typeof` operator reports a value's type as a string, with one famous quirk: `typeof null` is `'object'`, a historical mistake that cannot be fixed. Variables are declared with `let` (can be reassigned), `const` (cannot be reassigned) and the older `var`. Prefer `const` by default and `let` only when you must reassign. `const` protects the **binding** (the name), not the value: a const object can still be changed. `let` and `const` are **block scoped** (they live inside the nearest `{ }`), while `var` is function scoped, which is a common source of bugs.

**How we will learn it**

1. Declare one variable of each primitive type and print its `typeof`.
2. Print `typeof null` and `typeof []` and note the surprises.
3. Try to reassign a const and catch the error.
4. Compare `var` and `let` inside a block.
5. Meet `bigint`, the type for integers beyond the safe range of number.

**Practice questions**

1. (Easy) Declare a string, number, bigint, boolean, undefined, null and symbol and print the typeof of each.
2. (Easy) Print typeof null, typeof [] and typeof function(){}. Which answer is misleading?
3. (Medium) Show that reassigning a const throws a TypeError, but pushing to a const array works.
4. (Medium) Show how var leaks out of a block while let does not.
5. (Medium) Show why Number.MAX_SAFE_INTEGER + 2 is wrong and how bigint fixes it.
6. (Easy) Swap the values of two variables using a temporary variable.

**Answers**

```js
// 1
const values = ['hi', 42, 10n, true, undefined, null, Symbol('id')];
for (const v of values) console.log(typeof v);
// -> string number bigint boolean undefined object symbol (null reports 'object')
// 2
console.log(typeof null, typeof [], typeof function () {}); // -> object object function
// typeof null is the misleading one: null is a primitive, so test it with value === null
// 3
const fixed = 1;
try {
  fixed = 2;
} catch (e) {
  console.log(e.name); // -> TypeError
}
const list = [1];
list.push(2);
console.log(list); // -> [ 1, 2 ]
// 4
{
  var leaky = 'visible outside';
  let scoped = 'only inside';
}
console.log(leaky); // -> visible outside
console.log(typeof scoped); // -> undefined (the name does not exist out here)
// 5
console.log(Number.MAX_SAFE_INTEGER + 2); // -> 9007199254740992 (off by one)
console.log(BigInt(Number.MAX_SAFE_INTEGER) + 2n); // -> 9007199254740993n
// 6
let a = 1;
let b = 2;
let temp = a;
a = b;
b = temp;
console.log(a, b); // -> 2 1
```

---

### Day 3: Numbers, strings and template literals

**Concept description**

JavaScript has one number type, a 64-bit floating-point value, so some decimals cannot be stored exactly: `0.1 + 0.2` is `0.30000000000000004`. Compare floats with a tolerance, and keep money in whole cents. `NaN` ("not a number") is the result of failed arithmetic and is the only value not equal to itself, so test it with `Number.isNaN`. `Number(x)` converts strictly (`Number('42px')` is `NaN`), while `parseInt` and `parseFloat` read as far as they can. `toFixed` returns a **string**, not a number. **Strings** are immutable sequences of UTF-16 code units; their methods return new strings. Useful ones: `slice`, `includes`, `startsWith`, `split`, `trim`, `padStart`, `replaceAll`, `at`. **Template literals** use backticks, allow `${expression}` and span several lines. Because strings count code units, some emoji have `length` 2; spreading a string (`[...s]`) iterates by whole characters.

**How we will learn it**

1. Reproduce 0.1 + 0.2 and compare it safely.
2. Convert the same messy strings with Number, parseInt and parseFloat.
3. Round a price and format it as currency with `Intl.NumberFormat`.
4. Chain string methods to clean text.
5. Count the length of an emoji two ways.

**Practice questions**

1. (Easy) Show 0.1 + 0.2 and test it equals 0.3 using a tolerance.
2. (Medium) Predict and print Number, parseInt and parseFloat of '42px', '3.9' and ''.
3. (Easy) Show that NaN === NaN is false and test for NaN correctly.
4. (Medium) Round 1234.5678 to two decimal places as a number, and also format 1234.5 as US dollars.
5. (Medium) Turn '  Hello, World!  ' into the slug hello-world.
6. (Medium) Build a two-line message with a template literal, and compare the length of an emoji with its character count.

**Answers**

```js
// 1
console.log(0.1 + 0.2); // -> 0.30000000000000004
console.log(Math.abs(0.1 + 0.2 - 0.3) < Number.EPSILON); // -> true
// 2
for (const s of ['42px', '3.9', '']) {
  console.log(JSON.stringify(s), Number(s), parseInt(s), parseFloat(s));
}
// -> "42px" NaN 42 42
// -> "3.9" 3.9 3 3.9
// -> "" 0 NaN NaN
// 3
console.log(NaN === NaN); // -> false
console.log(Number.isNaN(NaN), Number.isNaN('abc')); // -> true false
// 4
console.log(Math.round(1234.5678 * 100) / 100); // -> 1234.57
console.log((1234.5678).toFixed(2), typeof (1234.5678).toFixed(2)); // -> 1234.57 string
console.log(new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(1234.5)); // -> $1,234.50
// 5
const slug = '  Hello, World!  '
  .trim()
  .toLowerCase()
  .replaceAll(/[^a-z0-9\s]/g, '')
  .replaceAll(/\s+/g, '-');
console.log(slug); // -> hello-world
// 6
const name = 'Ada';
const message = `Hello, ${name}!
Two plus two is ${2 + 2}.`;
console.log(message);
console.log('😀'.length, [...'😀'].length); // -> 2 1
```

---

### Day 4: Operators, equality, truthy and falsy

**Concept description**

Arithmetic operators (`+ - * / % **`), comparison operators (`< > <= >=`) and logical operators (`&& || !`) are familiar. The traps are in equality. **`==`** converts types before comparing (so `'1' == 1` is true), while **`===`** compares without conversion. Use `===` and `!==` by default. The only common use of `==` is `x == null`, which is true for both `null` and `undefined`. `Object.is` is like `===` except that `Object.is(NaN, NaN)` is true and `Object.is(0, -0)` is false. In conditions, every value is either **falsy** or **truthy**. The falsy values are `false`, `0`, `-0`, `0n`, `''`, `null`, `undefined` and `NaN`; everything else is truthy, including `'0'`, `[]` and `{}`. `&&` and `||` return one of their operands, not necessarily a boolean, and they **short-circuit** (they skip the right side when the left side decides the result). `??` (nullish coalescing) falls back only for `null` or `undefined`, unlike `||`, which also falls back for `0` and `''`. Logical assignment (`||=`, `&&=`, `??=`) combines these with assignment.

**How we will learn it**

1. Predict each loose-equality result before you run it.
2. Test every falsy value with `Boolean(...)`.
3. Compare `||` with `??` on 0 and an empty string.
4. Set defaults with `??=`.

**Practice questions**

1. (Medium) Predict, then print: `0 == ''`, `null == undefined`, `null == 0`, `'1' == 1`, `[] == false`, `NaN == NaN`.
2. (Easy) List all eight falsy values and prove each with Boolean().
3. (Medium) A user sets volume to 0 and a title to ''. Apply the defaults 50 and 'Untitled' with || and then with ??. Which is correct?
4. (Medium) Fill in missing options with ??= without overwriting values that are set (including 0).
5. (Easy) Show what Object.is says about NaN and -0.
6. (Medium) Use short-circuiting to read user && user.name safely when user may be null.

**Answers**

```js
// 1
console.log(0 == '', null == undefined, null == 0, '1' == 1, [] == false, NaN == NaN);
// -> true true false true true false
// 2
const falsy = [false, 0, -0, 0n, '', null, undefined, NaN];
console.log(falsy.map(Boolean)); // -> eight false values
// 3  ?? is correct because 0 and '' are real values the user chose
const settings = { volume: 0, title: '' };
console.log(settings.volume || 50, settings.title || 'Untitled'); // -> 50 Untitled (wrong)
console.log(settings.volume ?? 50, settings.title ?? 'Untitled'); // -> 0 '' (right)
// 4
const options = { retries: 0, timeout: undefined };
options.retries ??= 3;
options.timeout ??= 1000;
options.verbose ??= false;
console.log(options); // -> { retries: 0, timeout: 1000, verbose: false }
// 5
console.log(Object.is(NaN, NaN), Object.is(0, -0)); // -> true false
// 6
for (const user of [null, { name: 'Ada' }]) {
  console.log(user && user.name); // -> null, then Ada
}
```

---

### Day 5: Conditionals and optional chaining

**Concept description**

`if / else if / else` runs the first branch whose condition is truthy. `switch` compares one value against several `case` labels using strict equality; without `break`, execution **falls through** into the next case, which is occasionally useful and usually a bug. The **ternary** operator `cond ? a : b` is an expression that picks one of two values. **Optional chaining** (`a?.b`, `a?.[0]`, `a?.()`) stops and returns `undefined` when `a` is `null` or `undefined`, instead of throwing. Combine it with `??` to supply a default. A **guard clause** returns early for invalid cases so the main logic is not buried in nested ifs.

**How we will learn it**

1. Write a function with an if / else-if chain.
2. Write a switch that uses deliberate fall-through, then one with break.
3. Replace a small if/else with a ternary.
4. Read deep properties with `?.` and `??`.
5. Flatten a nested function with guard clauses.

**Practice questions**

1. (Easy) Write grade(score) returning A for 90 and above, B for 80 to 89, C for 70 to 79, otherwise F.
2. (Medium) Write dayType(day) using switch where 'sat' and 'sun' fall through to 'weekend' and others give 'weekday'.
3. (Easy) Write plural(n, word) that returns, for example, '1 item' and '3 items'.
4. (Medium) Read order.customer.address.city, order.items[0].name and order.notify?.() safely from objects that may lack those parts.
5. (Medium) Rewrite a function with three nested ifs as guard clauses.

**Answers**

```js
// 1
function grade(score) {
  if (score >= 90) return 'A';
  if (score >= 80) return 'B';
  if (score >= 70) return 'C';
  return 'F';
}
console.log(grade(95), grade(85), grade(72), grade(10)); // -> A B C F
// 2
function dayType(day) {
  switch (day) {
    case 'sat':
    case 'sun':
      return 'weekend';
    default:
      return 'weekday';
  }
}
console.log(dayType('sun'), dayType('mon')); // -> weekend weekday
// 3
const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;
console.log(plural(1, 'item'), plural(3, 'item')); // -> 1 item 3 items
// 4
const full = { customer: { address: { city: 'Pune' } }, items: [{ name: 'pen' }], notify: () => 'sent' };
const empty = {};
for (const order of [full, empty]) {
  console.log(order.customer?.address?.city ?? 'unknown', order.items?.[0]?.name ?? 'none', order.notify?.());
}
// -> Pune pen sent
// -> unknown none undefined
// 5
function discount(user, cart) {
  if (!user) return 0;
  if (!user.isMember) return 0;
  if (cart.total < 100) return 0;
  return cart.total * 0.1;
}
console.log(discount({ isMember: true }, { total: 200 })); // -> 20
console.log(discount(null, { total: 200 })); // -> 0
```

---

### Day 6: Loops

**Concept description**

A **loop** repeats code. `for (init; test; step)` suits counted repetition. `while (test)` repeats while a condition holds and `do ... while` always runs at least once. `for...of` iterates over the **values** of any iterable (arrays, strings, Maps, Sets). `for...in` iterates over the **keys** of an object, including inherited ones, and gives string indexes for arrays, so avoid it for arrays. `break` leaves a loop, `continue` skips to the next round, and a **label** (`outer:`) lets `break` or `continue` target an outer loop. An infinite loop is almost always a condition that never becomes false, so check that the loop variable actually moves toward the end.

**How we will learn it**

1. Sum numbers with a counted for loop.
2. Walk an array with `for...of` and then with `.entries()` to get indexes.
3. Compare `for...in` and `for...of` on the same array.
4. Use a labelled continue to find primes.

**Practice questions**

1. (Easy) Sum the numbers 1 to 100 with a for loop.
2. (Medium) Build an array for 1 to 15 where multiples of 3 become Fizz, multiples of 5 become Buzz, and both become FizzBuzz.
3. (Easy) Print each fruit with its index using for...of and entries().
4. (Medium) Show what for...in gives for an array and why for...of is better there.
5. (Medium) Count the steps of the Collatz sequence from 27 to 1 using while (halve even numbers, otherwise triple and add 1).
6. (Hard) List the prime numbers below 30 using a labelled continue.

**Answers**

```js
// 1
let total = 0;
for (let i = 1; i <= 100; i++) total += i;
console.log(total); // -> 5050
// 2
const out = [];
for (let i = 1; i <= 15; i++) {
  if (i % 15 === 0) out.push('FizzBuzz');
  else if (i % 3 === 0) out.push('Fizz');
  else if (i % 5 === 0) out.push('Buzz');
  else out.push(i);
}
console.log(out.join(' ')); // -> 1 2 Fizz 4 Buzz Fizz 7 8 Fizz Buzz 11 Fizz 13 14 FizzBuzz
// 3
for (const [i, fruit] of ['apple', 'pear', 'plum'].entries()) console.log(i, fruit);
// -> 0 apple, 1 pear, 2 plum
// 4  for...in yields string keys (and would include inherited enumerable properties)
for (const key in ['a', 'b']) console.log(key, typeof key); // -> 0 string, 1 string
// 5
let n = 27;
let steps = 0;
while (n !== 1) {
  n = n % 2 === 0 ? n / 2 : 3 * n + 1;
  steps++;
}
console.log(steps); // -> 111
// 6
const primes = [];
outer: for (let candidate = 2; candidate < 30; candidate++) {
  for (let d = 2; d * d <= candidate; d++) {
    if (candidate % d === 0) continue outer;
  }
  primes.push(candidate);
}
console.log(primes.join(' ')); // -> 2 3 5 7 11 13 17 19 23 29
```

---

### Day 7: Functions

**Concept description**

A **function** is a reusable block of code that takes **parameters** and may **return** a value (without a return, it gives `undefined`). Three common forms: a **declaration** (`function add(a, b) { }`, which is **hoisted**, meaning usable before its line), a **function expression** (`const add = function (a, b) { }`) and an **arrow function** (`const add = (a, b) => a + b`). Functions are **first-class values**: you can store them, pass them as arguments (a **callback**) and return them from other functions. **Default parameters** (`function f(x = 1)`) fill in missing arguments. A **rest parameter** (`...nums`) collects extra arguments into a real array. An arrow function with an object literal body needs parentheses: `() => ({ a: 1 })`. A **pure function** gives the same output for the same input and changes nothing outside itself, which makes it easy to test.

**How we will learn it**

1. Write the same function three ways.
2. Add a default parameter and a rest parameter.
3. Write a function that returns a function.
4. Pass a function as an argument.
5. Spot and fix a function that mutates its input.

**Practice questions**

1. (Easy) Write greet(name = 'friend') that returns Hello, name.
2. (Easy) Write sum(...nums) that adds any number of arguments.
3. (Medium) Write makeMultiplier(factor) that returns a function multiplying its argument by factor.
4. (Medium) Write applyTwice(fn, value) and use it to add 3 twice.
5. (Medium) Write an arrow function that returns the object { id, label } and show the parentheses requirement.
6. (Medium) Fix addItem so it returns a new array instead of changing the one it receives.

**Answers**

```js
// 1
function greet(name = 'friend') {
  return `Hello, ${name}`;
}
console.log(greet(), greet('Ada')); // -> Hello, friend  Hello, Ada
// 2
const sum = (...nums) => nums.reduce((a, b) => a + b, 0);
console.log(sum(), sum(1, 2, 3)); // -> 0 6
// 3
function makeMultiplier(factor) {
  return (x) => x * factor;
}
const triple = makeMultiplier(3);
console.log(triple(5)); // -> 15
// 4
const applyTwice = (fn, value) => fn(fn(value));
console.log(applyTwice((x) => x + 3, 10)); // -> 16
// 5
const makeTag = (id, label) => ({ id, label });
console.log(makeTag(1, 'new')); // -> { id: 1, label: 'new' }
// without parentheses the braces are read as a function body and nothing is returned
const broken = (id) => { id };
console.log(broken(1)); // -> undefined
// 6
const addItem = (list, item) => [...list, item];
const original = ['a'];
const updated = addItem(original, 'b');
console.log(original, updated); // -> [ 'a' ] [ 'a', 'b' ]
```

---

### Day 8: Checkpoint 1, Foundations

**Concept description**

No new concepts. You combine Days 1 to 7: values, strings, operators, conditionals, loops and functions. Spend about 10 minutes on each problem. Whichever one takes noticeably longer is your signal to revisit that day before moving on.

**How we will learn it**

1. Do each problem without looking at the answers. Write the function, predict the output, then run it.
2. Check the answers only after you have a working version of your own.
3. Note any problem that took over 10 minutes and re-read the matching day.

**Practice questions**

1. (Easy) Write isPalindrome(text) that ignores case, spaces and punctuation.
2. (Easy) Write countVowels(text).
3. (Medium) Write titleCase(sentence) that capitalises the first letter of every word.
4. (Medium) Write largest(numbers) using a loop and no Math.max. Return undefined for an empty array.
5. (Medium) Write wordFrequency(text) that returns an object of lowercase word counts.
6. (Hard) Write isLeapYear(year) and use it to list the leap years from 1896 to 1912.

**Answers**

```js
// 1
function isPalindrome(text) {
  const clean = text.toLowerCase().replaceAll(/[^a-z0-9]/g, '');
  let left = 0;
  let right = clean.length - 1;
  while (left < right) {
    if (clean[left] !== clean[right]) return false;
    left++;
    right--;
  }
  return true;
}
console.log(isPalindrome('A man, a plan, a canal: Panama'), isPalindrome('hello')); // -> true false
// 2
function countVowels(text) {
  let count = 0;
  for (const ch of text.toLowerCase()) if ('aeiou'.includes(ch)) count++;
  return count;
}
console.log(countVowels('Education')); // -> 5
// 3
function titleCase(sentence) {
  return sentence
    .split(' ')
    .map((w) => (w ? w[0].toUpperCase() + w.slice(1).toLowerCase() : w))
    .join(' ');
}
console.log(titleCase('the quick bROWN fox')); // -> The Quick Brown Fox
// 4
function largest(numbers) {
  if (numbers.length === 0) return undefined;
  let best = numbers[0];
  for (const n of numbers) if (n > best) best = n;
  return best;
}
console.log(largest([3, 9, -2, 7]), largest([])); // -> 9 undefined
// 5
function wordFrequency(text) {
  const counts = {};
  for (const word of text.toLowerCase().match(/[a-z']+/g) ?? []) {
    counts[word] = (counts[word] ?? 0) + 1;
  }
  return counts;
}
console.log(wordFrequency('The cat and the hat and the bat')); // -> { the: 3, cat: 1, and: 2, hat: 1, bat: 1 }
// 6
const isLeapYear = (y) => (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
const leaps = [];
for (let y = 1896; y <= 1912; y++) if (isLeapYear(y)) leaps.push(y);
console.log(leaps.join(' ')); // -> 1896 1904 1908 1912
```

---
## Module 2: Data and functions in depth

### Day 9: Arrays

**Concept description**

An **array** is an ordered list of values, indexed from 0. `length` is the count, `arr[arr.length - 1]` or `arr.at(-1)` is the last item. Four methods change an array **in place** (they **mutate** it): `push` and `pop` work at the end, `unshift` and `shift` at the start. `slice(start, end)` returns a copy of a part without changing the original; `splice(start, deleteCount, ...items)` removes or inserts items and does change the original. `sort()` with no argument sorts items **as strings**, so `[10, 9, 1]` becomes `[1, 10, 9]`; pass a comparison function for numbers. `sort` and `reverse` mutate, while `toSorted`, `toReversed` and `toSpliced` return new arrays. `includes` finds `NaN` but `indexOf` does not. `Array.from` builds arrays from iterables or from `{ length: n }`. Beware `new Array(3).fill([])`: all three slots hold the **same** inner array.

**How we will learn it**

1. Add and remove items at both ends and print after each step.
2. Compare slice with splice on the same data.
3. Sort numbers wrongly and then correctly.
4. Search with indexOf, includes and at.
5. Build arrays with Array.from and expose the fill trap.

**Practice questions**

1. (Easy) Starting from [2, 3], use push, unshift, pop and shift so that you can print the array after each step.
2. (Medium) From ['a','b','c','d','e'], copy the middle three items with slice, then remove two items starting at index 1 with splice and print both arrays.
3. (Medium) Sort [10, 9, 1, 100] as a default sort, then numerically ascending, then numerically without changing the original (toSorted).
4. (Medium) Show that includes finds NaN while indexOf does not, and read the last item with at(-1).
5. (Medium) Build [0, 1, 4, 9, 16] with Array.from, then show the shared-reference problem of new Array(3).fill([]) and a correct version.
6. (Medium) Remove duplicates from [1, 2, 2, 3, 1] using filter and indexOf.

**Answers**

```js
// 1
const a = [2, 3];
a.push(4); console.log(a); // -> [ 2, 3, 4 ]
a.unshift(1); console.log(a); // -> [ 1, 2, 3, 4 ]
console.log(a.pop(), a); // -> 4 [ 1, 2, 3 ]
console.log(a.shift(), a); // -> 1 [ 2, 3 ]
// 2
const letters = ['a', 'b', 'c', 'd', 'e'];
console.log(letters.slice(1, 4)); // -> [ 'b', 'c', 'd' ]
console.log(letters.splice(1, 2), letters); // -> [ 'b', 'c' ] [ 'a', 'd', 'e' ]
// 3
const nums = [10, 9, 1, 100];
console.log([...nums].sort()); // -> [ 1, 10, 100, 9 ]  (string order)
console.log([...nums].sort((x, y) => x - y)); // -> [ 1, 9, 10, 100 ]
console.log(nums.toSorted((x, y) => x - y), nums); // -> sorted copy, original unchanged
// 4
console.log([NaN].includes(NaN), [NaN].indexOf(NaN)); // -> true -1
console.log([5, 6, 7].at(-1)); // -> 7
// 5
console.log(Array.from({ length: 5 }, (_, i) => i * i)); // -> [ 0, 1, 4, 9, 16 ]
const shared = new Array(3).fill([]);
shared[0].push('x');
console.log(shared); // -> [ [ 'x' ], [ 'x' ], [ 'x' ] ]  (one array, three references)
const separate = Array.from({ length: 3 }, () => []);
separate[0].push('x');
console.log(separate); // -> [ [ 'x' ], [], [] ]
// 6
const unique = [1, 2, 2, 3, 1].filter((v, i, arr) => arr.indexOf(v) === i);
console.log(unique); // -> [ 1, 2, 3 ]
```

---

### Day 10: Array methods that transform data

**Concept description**

Most everyday data work uses a small set of array methods that take a **callback** and return a new value without mutating the array. `map` transforms every item into a new array of the same length. `filter` keeps items for which the callback returns truthy. `reduce(callback, initial)` folds the array into one value (a number, an object, anything); always pass the initial value. `find` and `findLast` return the first or last match (or `undefined`), `findIndex` returns the position, `some` asks whether any item matches and `every` whether all do. `flat` flattens nested arrays and `flatMap` maps then flattens one level. `forEach` runs code for each item but returns nothing, so use it only for side effects. Methods chain: `list.filter(...).map(...).sort(...)`. Beware passing a function that takes extra parameters: `['1','2','3'].map(parseInt)` fails because `map` also passes the index.

**How we will learn it**

1. Write map, filter and reduce each on a list of numbers.
2. Use reduce to build an object, not just a number.
3. Practise find, some and every.
4. Chain methods on a list of product objects.
5. Reproduce the parseInt trap.

**Practice questions**

1. (Easy) Square every number in [1, 2, 3, 4] and keep only the even results.
2. (Medium) Total the prices in an array of products using reduce, then count products per category into an object.
3. (Easy) Find the first product over 20 and ask whether some product is out of stock and whether every price is positive.
4. (Medium) From a list of products, get the names of in-stock items sorted by price, cheapest first.
5. (Medium) Given posts with a tags array, produce a sorted list of unique tags with flatMap.
6. (Medium) Explain and fix why ['1','2','3'].map(parseInt) returns [1, NaN, NaN].

**Answers**

```js
const products = [
  { name: 'pen', price: 3, category: 'office', inStock: true },
  { name: 'desk', price: 150, category: 'furniture', inStock: false },
  { name: 'lamp', price: 25, category: 'furniture', inStock: true },
  { name: 'ink', price: 12, category: 'office', inStock: true },
];
// 1
console.log([1, 2, 3, 4].map((n) => n * n).filter((n) => n % 2 === 0)); // -> [ 4, 16 ]
// 2
console.log(products.reduce((sum, p) => sum + p.price, 0)); // -> 190
console.log(products.reduce((acc, p) => {
  acc[p.category] = (acc[p.category] ?? 0) + 1;
  return acc;
}, {})); // -> { office: 2, furniture: 2 }
// 3
console.log(products.find((p) => p.price > 20)?.name); // -> desk
console.log(products.some((p) => !p.inStock), products.every((p) => p.price > 0)); // -> true true
// 4
console.log(products.filter((p) => p.inStock).toSorted((a, b) => a.price - b.price).map((p) => p.name));
// -> [ 'pen', 'ink', 'lamp' ]
// 5
const posts = [{ tags: ['js', 'web'] }, { tags: ['ts', 'js'] }, { tags: [] }];
console.log([...new Set(posts.flatMap((p) => p.tags))].sort()); // -> [ 'js', 'ts', 'web' ]
// 6  map calls parseInt(value, index, array); the index is read as the radix
console.log(['1', '2', '3'].map(parseInt)); // -> [ 1, NaN, NaN ]
console.log(['1', '2', '3'].map((s) => parseInt(s, 10))); // -> [ 1, 2, 3 ]
console.log(['1', '2', '3'].map(Number)); // -> [ 1, 2, 3 ]
```

---

### Day 11: Objects

**Concept description**

An **object** is a collection of key-value pairs. Read a property with `obj.key` or, when the key is in a variable or not a valid name, `obj['some key']`. In an object literal you can use **shorthand** (`{ name }`), **computed keys** (`{ [key]: 1 }`) and method shorthand (`{ greet() { } }`). `'key' in obj` tests for a key including inherited ones, while `Object.hasOwn(obj, 'key')` tests only the object's own keys; neither is fooled by a property whose value is `undefined`. `Object.keys`, `Object.values` and `Object.entries` list properties, and `Object.fromEntries` turns pairs back into an object. Objects are **reference types**: assigning one to another variable copies the reference, not the object, and `===` compares references. Integer-like keys are always listed first in ascending order, then the other keys in insertion order. `Object.groupBy(items, fn)` groups items by the key the function returns.

**How we will learn it**

1. Build an object with shorthand and a computed key.
2. Transform every value through entries and fromEntries.
3. Compare `in`, `hasOwn` and a plain undefined check.
4. Prove that two variables can point at one object.
5. Group a list of people.

**Practice questions**

1. (Easy) Create a user from variables name and age with shorthand, and add a property whose key is stored in a variable.
2. (Medium) Given prices { a: 10, b: 20 }, return a new object with every price doubled.
3. (Medium) Show how in, hasOwn and an undefined check differ for a property set to undefined and for an inherited property such as toString.
4. (Medium) Show that two variables can refer to the same object, and that two equal-looking objects are not ===.
5. (Medium) Group people into 'minor' and 'adult' with Object.groupBy.
6. (Medium) Predict the key order of { b: 1, 2: 1, a: 1, 1: 1 }.

**Answers**

```js
// 1
const name = 'Ada';
const age = 36;
const field = 'role';
const user = { name, age, [field]: 'engineer' };
console.log(user); // -> { name: 'Ada', age: 36, role: 'engineer' }
// 2
const prices = { a: 10, b: 20 };
console.log(Object.fromEntries(Object.entries(prices).map(([k, v]) => [k, v * 2]))); // -> { a: 20, b: 40 }
// 3
const o = { x: undefined };
console.log('x' in o, Object.hasOwn(o, 'x'), o.x !== undefined); // -> true true false
console.log('toString' in o, Object.hasOwn(o, 'toString')); // -> true false
// 4
const p1 = { id: 1 };
const p2 = p1;
p2.id = 99;
console.log(p1.id, p1 === p2, { id: 1 } === { id: 1 }); // -> 99 true false
// 5
const people = [{ n: 'A', age: 12 }, { n: 'B', age: 30 }, { n: 'C', age: 17 }];
const groups = Object.groupBy(people, (p) => (p.age < 18 ? 'minor' : 'adult'));
console.log(groups.minor.map((p) => p.n), groups.adult.map((p) => p.n)); // -> [ 'A', 'C' ] [ 'B' ]
// 6
console.log(Object.keys({ b: 1, 2: 1, a: 1, 1: 1 })); // -> [ '1', '2', 'b', 'a' ]
```

---

### Day 12: Destructuring, spread and rest

**Concept description**

**Destructuring** unpacks values into variables. For objects use `const { name, age } = user`, with renaming (`{ name: userName }`), defaults (`{ role = 'guest' }`) and nesting. For arrays use position: `const [first, , third] = list`. A destructuring pattern is also allowed in a function parameter, which is how options objects are usually read. The three dots mean two related things. **Spread** (`...x` in a call, array or object literal) expands items: `[...a, ...b]` and `{ ...defaults, ...overrides }`, where later keys win. **Rest** (`...x` on the left of an assignment or in a parameter list) gathers the remainder: `const [head, ...tail] = list`. Spread makes a **shallow** copy, meaning inner objects are still shared with the original, so updating nested data immutably means spreading at each level you change.

**How we will learn it**

1. Destructure an object with a rename and a default.
2. Destructure an array with a skipped slot and a rest.
3. Destructure in a function parameter with a default options object.
4. Merge objects and update a nested value without mutating.
5. Demonstrate the shallow-copy trap.

**Practice questions**

1. (Easy) From { name: 'Ada', age: 36 } read name as userName and a missing role with default 'guest'.
2. (Easy) From [1, 2, 3, 4, 5] take the first, the third and the rest after the third.
3. (Medium) Write connect({ host = 'localhost', port = 80 } = {}) and call it with no argument and with a partial object.
4. (Medium) Merge defaults and overrides, then change settings.theme.color in a new object without touching the old one.
5. (Medium) Show that a spread copy still shares an inner array with the original.
6. (Easy) Swap two variables with destructuring, and return two values from a function.

**Answers**

```js
// 1
const { name: userName, role = 'guest' } = { name: 'Ada', age: 36 };
console.log(userName, role); // -> Ada guest
// 2
const [first, , third, ...rest] = [1, 2, 3, 4, 5];
console.log(first, third, rest); // -> 1 3 [ 4, 5 ]
// 3
function connect({ host = 'localhost', port = 80 } = {}) {
  return `${host}:${port}`;
}
console.log(connect(), connect({ port: 8080 })); // -> localhost:80 localhost:8080
// 4
const defaults = { lang: 'en', theme: { color: 'blue', size: 12 } };
const merged = { ...defaults, lang: 'fr' };
const updated = { ...merged, theme: { ...merged.theme, color: 'red' } };
console.log(defaults.theme.color, updated.theme.color, updated.lang); // -> blue red fr
// 5
const original = { tags: ['a'] };
const copy = { ...original };
copy.tags.push('b');
console.log(original.tags); // -> [ 'a', 'b' ]  (the inner array is shared)
// 6
let x = 1;
let y = 2;
[x, y] = [y, x];
console.log(x, y); // -> 2 1
const minMax = (list) => [Math.min(...list), Math.max(...list)];
const [lo, hi] = minMax([4, 9, 2]);
console.log(lo, hi); // -> 2 9
```

---

### Day 13: Scope, hoisting and closures

**Concept description**

**Scope** decides where a name is visible. JavaScript uses **lexical scope**: a function sees the variables of the place where it was written, not where it is called. **Hoisting** means declarations are registered before the code runs. `var` is hoisted and starts as `undefined`; `let` and `const` are hoisted too but sit in the **temporal dead zone** (TDZ) until their line runs, and reading them earlier throws a ReferenceError. A **closure** is a function together with the variables it remembers from its surroundings. Closures let you keep private state (a counter no one else can touch), build function factories, and cache results (**memoization**). A classic bug: with `var`, all callbacks created in a loop share one variable; with `let`, each iteration gets its own.

**How we will learn it**

1. Read a let and a var before declaration and catch the difference.
2. Build a counter whose count cannot be changed from outside.
3. Create functions inside a loop with var and with let.
4. Build once() and memoize() wrappers.

**Practice questions**

1. (Easy) Show what happens when you read a var and a let before their declarations.
2. (Medium) Write makeCounter() returning increment and current functions that share a private count.
3. (Medium) Create three functions in a loop with var and then with let, call them later, and explain the difference.
4. (Medium) Write once(fn) that runs fn only the first time and returns the same result afterwards.
5. (Medium) Write memoize(fn) for a one-argument function and show it calls fn only once per argument.
6. (Hard) Write createAccount(initial) with deposit and balance functions where the balance variable cannot be read or set directly.

**Answers**

```js
// 1
console.log(typeof hoistedVar); // -> undefined
var hoistedVar = 1;
try {
  console.log(hoistedLet);
} catch (e) {
  console.log(e.name); // -> ReferenceError (temporal dead zone)
}
let hoistedLet = 2;
// 2
function makeCounter() {
  let count = 0;
  return { increment: () => ++count, current: () => count };
}
const c = makeCounter();
c.increment(); c.increment();
console.log(c.current(), c.count); // -> 2 undefined
// 3
const withVar = [];
for (var i = 0; i < 3; i++) withVar.push(() => i);
const withLet = [];
for (let j = 0; j < 3; j++) withLet.push(() => j);
console.log(withVar.map((f) => f())); // -> [ 3, 3, 3 ]  (one shared i)
console.log(withLet.map((f) => f())); // -> [ 0, 1, 2 ]  (a new j per iteration)
// 4
function once(fn) {
  let called = false;
  let result;
  return (...args) => {
    if (!called) {
      called = true;
      result = fn(...args);
    }
    return result;
  };
}
let runs = 0;
const init = once(() => ++runs);
init(); init();
console.log(runs, init()); // -> 1 1
// 5
function memoize(fn) {
  const cache = new Map();
  return (arg) => {
    if (!cache.has(arg)) cache.set(arg, fn(arg));
    return cache.get(arg);
  };
}
let calls = 0;
const slowSquare = (n) => { calls++; return n * n; };
const fastSquare = memoize(slowSquare);
fastSquare(9); fastSquare(9); fastSquare(4);
console.log(calls); // -> 2
// 6
function createAccount(initial) {
  let balance = initial;
  return {
    deposit(amount) { balance += amount; return balance; },
    balance: () => balance,
  };
}
const acct = createAccount(100);
acct.deposit(50);
console.log(acct.balance(), Object.keys(acct)); // -> 150 [ 'deposit', 'balance' ]  (the variable itself is unreachable)
```

---

### Day 14: Map, Set and WeakMap

**Concept description**

A **Map** stores key-value pairs where keys can be of **any type** (objects included), it remembers insertion order, and it has a `size`. Its API is `set`, `get`, `has`, `delete`, `clear` and iteration with `for...of`. Plain objects turn every key into a string, which is why a Map is the safer choice for dictionaries with unknown keys (for example user-supplied words like `constructor`). A **Set** stores **unique** values; adding a duplicate does nothing. Converting an array to a Set and back removes duplicates while keeping order. Set maths (union, intersection, difference) is easy with spread and filter. A **WeakMap** holds its keys weakly: when nothing else refers to a key object, the entry can be garbage collected, so it suits private metadata attached to objects. WeakMap keys must be objects and a WeakMap cannot be iterated.

**How we will learn it**

1. Count words with a Map and compare with an object.
2. Remove duplicates with a Set.
3. Write union, intersection and difference.
4. Use an object as a Map key.
5. Use the Map's insertion order to build a small cache.

**Practice questions**

1. (Easy) Count the words in 'a b a c b a' with a Map and print the entries.
2. (Easy) Remove duplicates from [3, 1, 3, 2, 1] keeping first-seen order.
3. (Medium) Write union, intersection and difference for two Sets.
4. (Medium) Show a Map keyed by objects, and show how a plain object mangles the same keys.
5. (Medium) Convert a Map to an object and back, and explain why JSON.stringify(map) loses the data.
6. (Hard) Write an LRU cache of capacity 2 using a Map: reading a key makes it most recent, and adding a third key evicts the least recent.

**Answers**

```js
// 1
const counts = new Map();
for (const w of 'a b a c b a'.split(' ')) counts.set(w, (counts.get(w) ?? 0) + 1);
console.log([...counts]); // -> [ [ 'a', 3 ], [ 'b', 2 ], [ 'c', 1 ] ]
// 2
console.log([...new Set([3, 1, 3, 2, 1])]); // -> [ 3, 1, 2 ]
// 3
const union = (a, b) => new Set([...a, ...b]);
const intersection = (a, b) => new Set([...a].filter((x) => b.has(x)));
const difference = (a, b) => new Set([...a].filter((x) => !b.has(x)));
const s1 = new Set([1, 2, 3]);
const s2 = new Set([2, 3, 4]);
console.log([...union(s1, s2)], [...intersection(s1, s2)], [...difference(s1, s2)]);
// -> [ 1, 2, 3, 4 ] [ 2, 3 ] [ 1 ]
// 4
const k1 = { id: 1 };
const k2 = { id: 2 };
const byObject = new Map([[k1, 'first'], [k2, 'second']]);
console.log(byObject.get(k1), byObject.size); // -> first 2
const mangled = {};
mangled[k1] = 'first';
mangled[k2] = 'second';
console.log(Object.keys(mangled)); // -> [ '[object Object]' ]  (both keys became one string)
// 5
const m = new Map([['a', 1], ['b', 2]]);
const asObject = Object.fromEntries(m);
console.log(asObject, new Map(Object.entries(asObject)).get('b')); // -> { a: 1, b: 2 } 2
console.log(JSON.stringify(m), JSON.stringify([...m])); // -> {} [["a",1],["b",2]]
// 6
class LRU {
  constructor(capacity) { this.capacity = capacity; this.map = new Map(); }
  get(key) {
    if (!this.map.has(key)) return undefined;
    const value = this.map.get(key);
    this.map.delete(key);
    this.map.set(key, value); // re-insert: now the most recent
    return value;
  }
  set(key, value) {
    this.map.delete(key);
    this.map.set(key, value);
    if (this.map.size > this.capacity) this.map.delete(this.map.keys().next().value);
  }
}
const cache = new LRU(2);
cache.set('a', 1); cache.set('b', 2);
cache.get('a');
cache.set('c', 3);
console.log([...cache.map.keys()]); // -> [ 'a', 'c' ]  ('b' was the least recent)
```

---

### Day 15: JSON, copying and immutability

**Concept description**

**JSON** (JavaScript Object Notation) is a text format for data. `JSON.stringify(value, replacer, indent)` turns a value into text and `JSON.parse(text, reviver)` turns text back into a value. JSON supports only strings, numbers, booleans, null, arrays and plain objects. So stringify **drops** `undefined`, functions and symbols (inside objects), turns `NaN` and `Infinity` into `null`, converts a `Date` into an ISO string (and parse does not turn it back), and throws on circular references. An object may define `toJSON()` to control its own output. To make a **deep copy**, `structuredClone` is the modern tool: it keeps dates, Maps, Sets and nested structure, and rejects functions. **Immutability** means never changing data in place, which avoids a whole class of bugs. `Object.freeze` blocks changes to an object's own properties but is **shallow**; changes silently fail in sloppy mode and throw a TypeError in strict mode.

**How we will learn it**

1. Round-trip an object through JSON with indentation.
2. List what JSON loses.
3. Revive dates with a reviver.
4. Compare structuredClone with a JSON clone and with spread.
5. Freeze an object, then deep-freeze it.

**Practice questions**

1. (Easy) Stringify an object with two-space indentation and parse it back.
2. (Medium) Predict the JSON of { a: undefined, b: () => 1, c: new Date(0), d: NaN, e: Infinity }.
3. (Medium) Use a reviver to turn any key ending in 'At' back into a Date.
4. (Medium) Deep copy { when: new Date(0), tags: new Set([1]) } with structuredClone and show that a JSON copy breaks it.
5. (Medium) Freeze an object in strict mode, show that writing throws, and write deepFreeze for nested data.
6. (Easy) Catch the error JSON.stringify throws for a circular object.

**Answers**

```js
// 1
const data = { name: 'Ada', langs: ['js', 'ts'] };
const text = JSON.stringify(data, null, 2);
console.log(text);
console.log(JSON.parse(text).langs[1]); // -> ts
// 2
console.log(JSON.stringify({ a: undefined, b: () => 1, c: new Date(0), d: NaN, e: Infinity }));
// -> {"c":"1970-01-01T00:00:00.000Z","d":null,"e":null}
// 3
const parsed = JSON.parse('{"createdAt":"1970-01-01T00:00:00.000Z","n":1}', (key, value) =>
  key.endsWith('At') ? new Date(value) : value);
console.log(parsed.createdAt instanceof Date, parsed.n); // -> true 1
// 4
const source = { when: new Date(0), tags: new Set([1]) };
const deep = structuredClone(source);
console.log(deep.when instanceof Date, deep.tags instanceof Set, deep.tags !== source.tags); // -> true true true
const viaJson = JSON.parse(JSON.stringify(source));
console.log(typeof viaJson.when, viaJson.tags); // -> string {}
// 5
const frozen = Object.freeze({ id: 1, nested: { n: 1 } });
(function () {
  'use strict';
  try { frozen.id = 2; } catch (e) { console.log(e.name); } // -> TypeError
})();
frozen.nested.n = 2; // allowed: freeze is shallow
console.log(frozen.nested.n); // -> 2
function deepFreeze(obj) {
  for (const value of Object.values(obj)) if (value && typeof value === 'object') deepFreeze(value);
  return Object.freeze(obj);
}
const solid = deepFreeze({ a: { b: [1, 2] } });
console.log(Object.isFrozen(solid.a.b)); // -> true
// 6
const loop = {};
loop.self = loop;
try { JSON.stringify(loop); } catch (e) { console.log(e.name); } // -> TypeError
```

---

### Day 16: Checkpoint 2, Data and functions

**Concept description**

No new concepts. You combine Days 9 to 15: arrays, objects, destructuring, closures, Map and Set, JSON. Spend about 10 minutes per problem; the one that runs long is your signal to revisit its day.

**How we will learn it**

1. Solve each problem without looking at the answers, predicting the output first.
2. Compare your solution with the answer only afterwards.
3. Re-read the matching day for any problem that took over 10 minutes.

**Practice questions**

1. (Easy) Write chunk(list, size) that splits a list into pieces of the given size.
2. (Medium) Write flatten(list) that flattens arrays nested to any depth without using flat.
3. (Medium) Write compose(...fns) that applies functions right to left.
4. (Hard) Write deepEqual(a, b) for primitives, arrays and plain objects.
5. (Medium) From an array of orders { customer, amount }, return customers with their total, sorted from highest to lowest.
6. (Hard) Write groupCount(list, keyFn) that returns a Map of key to count, then print the two most common keys.

**Answers**

```js
// 1
function chunk(list, size) {
  const out = [];
  for (let i = 0; i < list.length; i += size) out.push(list.slice(i, i + size));
  return out;
}
console.log(chunk([1, 2, 3, 4, 5], 2)); // -> [ [ 1, 2 ], [ 3, 4 ], [ 5 ] ]
// 2
const flatten = (list) => list.reduce((acc, x) => acc.concat(Array.isArray(x) ? flatten(x) : x), []);
console.log(flatten([1, [2, [3, [4]], 5]])); // -> [ 1, 2, 3, 4, 5 ]
// 3
const compose = (...fns) => (x) => fns.reduceRight((acc, fn) => fn(acc), x);
console.log(compose((x) => x + 1, (x) => x * 2)(5)); // -> 11
// 4
function deepEqual(a, b) {
  if (Object.is(a, b)) return true;
  if (typeof a !== 'object' || typeof b !== 'object' || a === null || b === null) return false;
  if (Array.isArray(a) !== Array.isArray(b)) return false;
  const ka = Object.keys(a);
  const kb = Object.keys(b);
  return ka.length === kb.length && ka.every((k) => Object.hasOwn(b, k) && deepEqual(a[k], b[k]));
}
console.log(deepEqual({ a: [1, { b: 2 }] }, { a: [1, { b: 2 }] }), deepEqual({ a: 1 }, { a: 2 })); // -> true false
// 5
const orders = [
  { customer: 'ann', amount: 20 }, { customer: 'bob', amount: 50 }, { customer: 'ann', amount: 40 },
];
const totals = orders.reduce((acc, { customer, amount }) => ({ ...acc, [customer]: (acc[customer] ?? 0) + amount }), {});
console.log(Object.entries(totals).sort(([, x], [, y]) => y - x)); // -> [ [ 'ann', 60 ], [ 'bob', 50 ] ]
// 6
function groupCount(list, keyFn) {
  const counts = new Map();
  for (const item of list) {
    const key = keyFn(item);
    counts.set(key, (counts.get(key) ?? 0) + 1);
  }
  return counts;
}
const byLength = groupCount(['a', 'bb', 'cc', 'dd', 'e', 'fff'], (w) => w.length);
console.log([...byLength].sort((x, y) => y[1] - x[1]).slice(0, 2)); // -> [ [ 2, 3 ], [ 1, 2 ] ]
```

---

## Module 3: The deeper language

### Day 17: this, call, apply and bind

**Concept description**

Inside a function, **`this`** is decided by **how the function is called**, not where it is written. The rules, in order: with `new`, `this` is the new object; with `call`, `apply` or `bind`, `this` is whatever you pass; as a method call (`obj.method()`), `this` is `obj`; otherwise it is `undefined` in strict mode (or the global object in sloppy mode). **Arrow functions** have no `this` of their own: they use the `this` of the surrounding code, which makes them ideal for callbacks inside methods. The classic bug is detaching a method (`const f = obj.method`), which loses the `obj.` and so loses `this`. `fn.call(thisArg, a, b)` calls immediately, `fn.apply(thisArg, [a, b])` takes an array, and `fn.bind(thisArg)` returns a new function with `this` fixed.

**How we will learn it**

1. Call a method normally, then detach it and call it again.
2. Fix the detached call with bind.
3. Borrow a method with call and apply.
4. Compare a regular function and an arrow function inside a method.
5. Use new with a constructor function.

**Practice questions**

1. (Medium) Show that a detached method loses its this.
2. (Easy) Fix it with bind.
3. (Medium) Use call to run a greeting function with a chosen this, and apply with an array to find a maximum.
4. (Medium) In a method that loops over an array with forEach, show why an arrow callback sees this and a regular function callback does not.
5. (Easy) Write a constructor function Point(x, y) and create a point with new.
6. (Hard) Predict the output: an object with a regular method that returns an arrow function, and another regular function returned from a method.

**Answers**

```js
// 1
'use strict';
const obj = { name: 'obj', hi() { return this === undefined ? 'lost this' : this.name; } };
console.log(obj.hi()); // -> obj
const detached = obj.hi;
console.log((function () { 'use strict'; return detached(); })()); // -> lost this
// 2
const bound = obj.hi.bind(obj);
console.log(bound()); // -> obj
// 3
function greet(greeting) { return `${greeting}, ${this.name}`; }
console.log(greet.call({ name: 'Ada' }, 'Hello')); // -> Hello, Ada
console.log(Math.max.apply(null, [3, 8, 5])); // -> 8
// 4
const team = {
  name: 'Core',
  members: ['a', 'b'],
  withArrow() { return this.members.map((m) => `${m}@${this.name}`); },
  withFunction() {
    return this.members.map(function (m) { return `${m}@${this === undefined ? 'undefined' : typeof this}`; });
  },
};
console.log(team.withArrow()); // -> [ 'a@Core', 'b@Core' ]
console.log(team.withFunction().length); // -> 2 (inside, this is not team)
// 5
function Point(x, y) { this.x = x; this.y = y; }
const p = new Point(1, 2);
console.log(p, p instanceof Point); // -> Point { x: 1, y: 2 } true
// 6
const probe = {
  v: 'probe',
  arrowInside() { return (() => this.v)(); },
  functionInside() { return (function () { return this; })(); },
};
console.log(probe.arrowInside()); // -> probe
console.log(probe.functionInside() === probe); // -> false
```

---

### Day 18: Prototypes and constructor functions

**Concept description**

Every object has a hidden link to another object called its **prototype**. When you read a property that the object does not have, JavaScript looks it up the **prototype chain** until it finds the property or reaches `null`. This is **inheritance by delegation**. `Object.create(proto)` makes a new object whose prototype is `proto`. A **constructor function** called with `new` creates an object whose prototype is the function's `.prototype` property, so methods put there are shared by every instance instead of being copied. `Object.getPrototypeOf(obj)` reads the link. `instanceof` checks whether a constructor's prototype is anywhere in the chain. Setting a property on an object **shadows** an inherited one rather than changing it. Classes (Day 19) are cleaner syntax for exactly this mechanism, so understanding it explains how classes behave.

**How we will learn it**

1. Delegate between two plain objects with Object.create.
2. Put a method on a constructor's prototype and compare instances.
3. Walk a prototype chain by hand.
4. See shadowing with hasOwn.
5. Build a two-level inheritance by hand.

**Practice questions**

1. (Easy) Create animal with a speak method and dog from it with Object.create, and call speak on dog.
2. (Medium) Write Person(name) with greet on Person.prototype and show two persons share one greet function.
3. (Medium) Print each step of the prototype chain of an array down to null.
4. (Medium) Show instanceof, isPrototypeOf and shadowing of an inherited property with hasOwn.
5. (Hard) Make Dog inherit from Animal using constructor functions, with Dog.prototype.speak calling the Animal version.

**Answers**

```js
// 1
const animal = { speak() { return `${this.name} makes a sound`; } };
const dog = Object.create(animal);
dog.name = 'Rex';
console.log(dog.speak()); // -> Rex makes a sound
// 2
function Person(name) { this.name = name; }
Person.prototype.greet = function () { return `Hi, ${this.name}`; };
const a = new Person('Ann');
const b = new Person('Bob');
console.log(a.greet(), a.greet === b.greet); // -> Hi, Ann true
// 3
let proto = Object.getPrototypeOf([]);
const chain = ['array'];
while (proto) {
  chain.push(proto === Array.prototype ? 'Array.prototype' : proto === Object.prototype ? 'Object.prototype' : 'other');
  proto = Object.getPrototypeOf(proto);
}
console.log(chain.join(' -> '), '-> null'); // -> array -> Array.prototype -> Object.prototype -> null
// 4
console.log(a instanceof Person, Person.prototype.isPrototypeOf(a)); // -> true true
a.greet = () => 'own greeting';
console.log(Object.hasOwn(a, 'greet'), a.greet(), b.greet()); // -> true own greeting Hi, Bob
// 5
function Animal(name) { this.name = name; }
Animal.prototype.speak = function () { return `${this.name} makes a sound`; };
function Dog(name) { Animal.call(this, name); }
Dog.prototype = Object.create(Animal.prototype);
Dog.prototype.constructor = Dog;
Dog.prototype.speak = function () { return `${Animal.prototype.speak.call(this)} (woof)`; };
const rex = new Dog('Rex');
console.log(rex.speak(), rex instanceof Animal); // -> Rex makes a sound (woof) true
```

---

### Day 19: Classes

**Concept description**

A **class** is syntax for a constructor function plus prototype methods. `constructor` initialises each instance, other methods are shared on the prototype, `static` members belong to the class itself, and **getters and setters** (`get area()`, `set value(v)`) look like properties but run code. Fields starting with `#` are truly **private**: only code inside the class body can read them. `class B extends A` sets up inheritance, and `super(...)` must be called in a subclass constructor before using `this`; `super.method()` calls the parent's version. A class field holding an arrow function (`handle = () => { }`) fixes `this` for that method, at the cost of one function per instance. Classes are not hoisted like functions (the TDZ applies). Prefer **composition** (an object that holds other objects) over deep inheritance trees; inheritance should model "is a" relationships only.

**How we will learn it**

1. Write a class with a private field, a getter and a method that throws.
2. Add a static counter.
3. Extend a base class and call super.
4. Validate through a setter.
5. Bind a method with an arrow field.
6. Replace inheritance with composition.

**Practice questions**

1. (Medium) Write BankAccount with a private #balance, deposit, withdraw (throwing if funds are short) and a balance getter.
2. (Easy) Add a static method that counts how many accounts were created.
3. (Medium) Write Shape with area() and describe(), and Circle and Rectangle subclasses that override area.
4. (Medium) Write a Temperature class whose setter rejects values below absolute zero (-273.15 Celsius) and exposes fahrenheit as a getter.
5. (Medium) Show how a detached method loses this and how an arrow class field fixes it.
6. (Medium) Write a Notifier that receives a logger object in its constructor instead of extending a Logger class.

**Answers**

```js
class BankAccount {
  #balance = 0;
  static count = 0;
  constructor(initial = 0) { this.#balance = initial; BankAccount.count++; }
  deposit(amount) { this.#balance += amount; return this; }
  withdraw(amount) {
    if (amount > this.#balance) throw new Error('Insufficient funds');
    this.#balance -= amount;
    return this;
  }
  get balance() { return this.#balance; }
  static total() { return BankAccount.count; }
}
// 1
const acct = new BankAccount(100).deposit(50);
console.log(acct.balance); // -> 150
try { acct.withdraw(500); } catch (e) { console.log(e.message); } // -> Insufficient funds
console.log(acct.balance, Object.keys(acct)); // -> 150 []  (the private field is invisible)
// 2
new BankAccount();
console.log(BankAccount.total()); // -> 2
// 3
class Shape {
  area() { return 0; }
  describe() { return `${this.constructor.name} with area ${this.area().toFixed(2)}`; }
}
class Circle extends Shape {
  constructor(r) { super(); this.r = r; }
  area() { return Math.PI * this.r ** 2; }
}
class Rectangle extends Shape {
  constructor(w, h) { super(); this.w = w; this.h = h; }
  area() { return this.w * this.h; }
}
console.log([new Circle(1), new Rectangle(2, 3)].map((s) => s.describe()));
// -> [ 'Circle with area 3.14', 'Rectangle with area 6.00' ]
// 4
class Temperature {
  #celsius = 0;
  set celsius(v) {
    if (v < -273.15) throw new RangeError('Below absolute zero');
    this.#celsius = v;
  }
  get celsius() { return this.#celsius; }
  get fahrenheit() { return this.#celsius * 9 / 5 + 32; }
}
const t = new Temperature();
t.celsius = 100;
console.log(t.fahrenheit); // -> 212
try { t.celsius = -300; } catch (e) { console.log(e.name); } // -> RangeError
// 5
class Button {
  label = 'ok';
  plain() { return this?.label; }
  arrow = () => this.label;
}
const btn = new Button();
const { plain, arrow } = btn;
console.log(plain(), arrow()); // -> undefined ok
// 6
class Notifier {
  constructor(logger) { this.logger = logger; }
  send(msg) { this.logger.log(`sent: ${msg}`); }
}
const lines = [];
new Notifier({ log: (m) => lines.push(m) }).send('hi');
console.log(lines); // -> [ 'sent: hi' ]
```

---

### Day 20: Modules

**Concept description**

A **module** is a file with its own scope that shares only what it **exports**. Modern JavaScript uses **ES modules** (ESM): `export const x`, `export default thing`, and `import { x } from './file.js'` or `import thing from './file.js'`. In Node.js a file is an ES module when it ends in `.mjs`, or in `.js` when package.json contains `"type": "module"`. The older **CommonJS** system uses `require()` and `module.exports`; `require` does not exist inside ES modules. Imports are **live bindings**: the importing file sees later changes to an exported `let`. `import()` (dynamic import) loads a module on demand and returns a promise. ES modules allow **top-level await**. Node's built-ins are imported with a `node:` prefix, such as `node:path` or `node:fs/promises`. `import.meta.url` is the current file's URL.

**How we will learn it**

1. Write a tiny module file and import it with a dynamic import.
2. Import a Node built-in with a named import.
3. Observe that require is missing in ESM and bring it back with createRequire.
4. Prove that imports are live bindings.

**Practice questions**

1. (Medium) Write a module file at runtime with a named export and a default export, then import both.
2. (Easy) Import join from node:path and print a path, and print the file name of the current module with fileURLToPath.
3. (Medium) Use a dynamic import with top-level await to load a module only when needed.
4. (Medium) Show that require is undefined in an ES module, and use createRequire to call it anyway.
5. (Hard) Show a live binding: a module exports a let counter and an increment function; the importer sees the new value.
6. (Easy) In one comment, say what you must change so that every .js file in a project is treated as an ES module.

**Answers**

```js
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createRequire } from 'node:module';
import { writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';

const dir = mkdtempSync(join(tmpdir(), 'esm-'));
// 1
writeFileSync(join(dir, 'math.mjs'), 'export const add = (a, b) => a + b;\nexport default function double(x) { return x * 2; }\n');
const math = await import(pathToFileURL(join(dir, 'math.mjs')).href);
console.log(math.add(2, 3), math.default(4)); // -> 5 8
// 2
console.log(join('a', 'b', 'c.txt')); // -> a/b/c.txt (backslashes on Windows)
console.log(fileURLToPath(import.meta.url).endsWith('.mjs')); // -> true
// 3  top-level await: no async wrapper needed in an ES module
const lazy = await import('node:os');
console.log(typeof lazy.platform()); // -> string
// 4
console.log(typeof require); // -> undefined
const nodeRequire = createRequire(import.meta.url);
console.log(nodeRequire('node:path').basename('/x/y.txt')); // -> y.txt
// 5
writeFileSync(join(dir, 'counter.mjs'), 'export let count = 0;\nexport function inc() { count++; }\n');
const counter = await import(pathToFileURL(join(dir, 'counter.mjs')).href);
console.log(counter.count); // -> 0
counter.inc();
console.log(counter.count); // -> 1  (a live binding, not a copy)
// 6  add "type": "module" to package.json
```

---

### Day 21: Errors and exceptions

**Concept description**

When something goes wrong, code can **throw** an error, which stops normal flow until a surrounding **try / catch** handles it. Always throw `Error` objects (or subclasses), never strings, because Errors carry a `name`, a `message` and a `stack`. `finally` runs whether or not an error occurred, even after a `return`, so it is the right place for cleanup. Built-in types include `TypeError`, `RangeError`, `SyntaxError` (for example from `JSON.parse`) and `ReferenceError`. Create **custom error classes** by extending `Error`, so callers can tell failures apart with `instanceof`. The `cause` option links a low-level error to your higher-level one: `new Error('load failed', { cause: err })`. Catch only what you can handle; rethrow the rest. For expected failures, such as invalid input, returning a result object (`{ ok: false, error }`) is often clearer than throwing.

**How we will learn it**

1. Catch a SyntaxError from bad JSON.
2. Write a custom ValidationError.
3. Watch the order of output with try, catch and finally.
4. Wrap a low-level error with a cause.
5. Return a result object instead of throwing.
6. Retry an operation.

**Practice questions**

1. (Easy) Parse '{bad json' inside try/catch and print the error name.
2. (Medium) Write ValidationError with a field property, throw it, and catch it using instanceof.
3. (Medium) Predict the printed order for a function that returns inside try and has a finally block that also prints.
4. (Medium) Catch a JSON error and throw a new Error that keeps it as its cause.
5. (Medium) Write safeParse(text) returning { ok: true, value } or { ok: false, error }.
6. (Hard) Write retry(fn, attempts) that calls fn until it succeeds, rethrowing the last error after the final attempt.

**Answers**

```js
// 1
try { JSON.parse('{bad json'); } catch (e) { console.log(e.name); } // -> SyntaxError
// 2
class ValidationError extends Error {
  constructor(field, message) {
    super(message);
    this.name = 'ValidationError';
    this.field = field;
  }
}
try { throw new ValidationError('email', 'Email is required'); }
catch (e) { console.log(e instanceof ValidationError, e.field, e.message); } // -> true email Email is required
// 3
function order() {
  try { console.log('try'); return 'returned'; }
  finally { console.log('finally'); }
}
console.log(order()); // -> try, finally, returned
// 4
function load(text) {
  try { return JSON.parse(text); }
  catch (err) { throw new Error('Could not load config', { cause: err }); }
}
try { load('nope'); } catch (e) { console.log(e.message, '<-', e.cause.name); } // -> Could not load config <- SyntaxError
// 5
function safeParse(text) {
  try { return { ok: true, value: JSON.parse(text) }; }
  catch (error) { return { ok: false, error }; }
}
console.log(safeParse('[1]').ok, safeParse('[').ok); // -> true false
// 6
function retry(fn, attempts) {
  let lastError;
  for (let i = 1; i <= attempts; i++) {
    try { return fn(i); } catch (e) { lastError = e; }
  }
  throw lastError;
}
console.log(retry((n) => { if (n < 3) throw new Error('flaky'); return `ok on try ${n}`; }, 5)); // -> ok on try 3
try { retry(() => { throw new Error('always'); }, 2); } catch (e) { console.log(e.message); } // -> always
```

---

### Day 22: Iterators and generators

**Concept description**

An **iterable** is any object with a `[Symbol.iterator]()` method that returns an **iterator**: an object with `next()` returning `{ value, done }`. Anything iterable works with `for...of`, spread (`[...x]`), destructuring, `Array.from`, `Map` and `Set`. Writing iterators by hand is tedious, so JavaScript has **generator functions**: `function*` with `yield`. Calling one returns an iterator that runs the function body only as far as the next `yield`, then pauses. This makes **lazy** sequences possible, including infinite ones, because values are produced only when asked for. `yield*` delegates to another iterable. `next(value)` sends a value back into the paused generator. Leaving a loop early (`break`) calls the iterator's `return()`, which lets generators run `finally` cleanup.

**How we will learn it**

1. Write an iterator by hand for a small array.
2. Make a class iterable with a generator method.
3. Write an infinite Fibonacci generator and take a few values.
4. Build a lazy map and filter pipeline from generators.
5. Walk a tree with yield*.
6. Send values into a generator.

**Practice questions**

1. (Medium) Write makeIterator(array) by hand using next() and use it in a while loop.
2. (Medium) Write a Range class (start, end) that works in for...of and spread.
3. (Medium) Write fibonacci() as an infinite generator and take(n, iterable) to read the first ten values.
4. (Hard) Build lazy map and filter generators and show that only the needed values are computed.
5. (Medium) Write an in-order traversal of a binary tree with yield*.
6. (Hard) Write a generator that receives numbers through next(value) and yields the running average.

**Answers**

```js
// 1
function makeIterator(arr) {
  let i = 0;
  return { next: () => (i < arr.length ? { value: arr[i++], done: false } : { value: undefined, done: true }) };
}
const it = makeIterator(['a', 'b']);
for (let r = it.next(); !r.done; r = it.next()) console.log(r.value); // -> a, b
// 2
class Range {
  constructor(start, end) { this.start = start; this.end = end; }
  *[Symbol.iterator]() { for (let n = this.start; n <= this.end; n++) yield n; }
}
console.log([...new Range(1, 5)]); // -> [ 1, 2, 3, 4, 5 ]
// 3
function* fibonacci() {
  let [a, b] = [0, 1];
  while (true) { yield a; [a, b] = [b, a + b]; }
}
function* take(n, iterable) {
  if (n <= 0) return;
  let i = 0;
  for (const x of iterable) { yield x; if (++i >= n) return; }
}
console.log([...take(10, fibonacci())]); // -> [ 0, 1, 1, 2, 3, 5, 8, 13, 21, 34 ]
// 4
let computed = 0;
function* map(iterable, fn) { for (const x of iterable) { computed++; yield fn(x); } }
function* filter(iterable, pred) { for (const x of iterable) if (pred(x)) yield x; }
const firstThree = [...take(3, filter(map(new Range(1, 1_000_000), (n) => n * n), (n) => n % 2 === 1))];
console.log(firstThree, computed); // -> [ 1, 9, 25 ] 5  (only five values were ever computed)
// 5
const tree = { v: 2, left: { v: 1 }, right: { v: 3, right: { v: 4 } } };
function* inOrder(node) {
  if (!node) return;
  yield* inOrder(node.left);
  yield node.v;
  yield* inOrder(node.right);
}
console.log([...inOrder(tree)]); // -> [ 1, 2, 3, 4 ]
// 6
function* runningAverage() {
  let sum = 0;
  let count = 0;
  let value = yield;
  while (true) {
    sum += value;
    count++;
    value = yield sum / count;
  }
}
const avg = runningAverage();
avg.next();
console.log(avg.next(10).value, avg.next(20).value, avg.next(60).value); // -> 10 15 30
```

---

### Day 23: Regular expressions

**Concept description**

A **regular expression** (regex) describes a text pattern. Write one as a literal, `/pattern/flags`, or with `new RegExp(string, flags)`. Building blocks: character classes (`\d` digit, `\w` word character, `\s` space, `[a-z]`), quantifiers (`*`, `+`, `?`, `{2,4}`), anchors (`^` start, `$` end), groups `( )` and alternation `a|b`. Quantifiers are **greedy** by default (as much as possible); add `?` to make them **lazy**. Important flags: `g` (all matches), `i` (ignore case), `m` (multiline anchors), `u` (Unicode) and `s` (dot matches newline). `re.test(s)` returns a boolean, `s.match(re)` and `s.matchAll(re)` return matches, and `s.replace(re, replacement)` can take a function. **Named groups** `(?<year>\d{4})` make results readable, and **lookahead** `(?=...)` matches without consuming. A regex with the `g` flag keeps a `lastIndex` between calls to `test`, which causes confusing alternating results, so avoid reusing a global regex with `test`. Escape user input before putting it in a regex.

**How we will learn it**

1. Test a simple pattern with test and anchors.
2. Extract all numbers with match and the g flag.
3. Use named groups and matchAll.
4. Replace with a function.
5. Reproduce the lastIndex trap.
6. Compare greedy and lazy matches.

**Practice questions**

1. (Easy) Test whether a string is exactly five digits.
2. (Easy) Extract every number from 'a1 b22 c333'.
3. (Medium) From '2024-03-15', read year, month and day with named groups, and list every date in a longer text with matchAll.
4. (Medium) Replace each word with its first letter capitalised using a replacement function.
5. (Medium) Show the lastIndex trap with a g-flag regex and test, and the fix.
6. (Medium) Extract the tag contents from '<b>one</b><b>two</b>' with a lazy quantifier, and show what a greedy one returns.

**Answers**

```js
// 1
console.log(/^\d{5}$/.test('12345'), /^\d{5}$/.test('123456')); // -> true false
// 2
console.log('a1 b22 c333'.match(/\d+/g)); // -> [ '1', '22', '333' ]
// 3
const { groups } = /(?<year>\d{4})-(?<month>\d{2})-(?<day>\d{2})/.exec('2024-03-15');
console.log(groups.year, groups.month, groups.day); // -> 2024 03 15
const text = 'from 2024-03-15 until 2025-01-02';
console.log([...text.matchAll(/(?<y>\d{4})-(?<m>\d{2})-(?<d>\d{2})/g)].map((m) => m[0])); // -> [ '2024-03-15', '2025-01-02' ]
// 4
console.log('the quick brown fox'.replace(/\b\w/g, (c) => c.toUpperCase())); // -> The Quick Brown Fox
// 5
const sticky = /a/g;
console.log(sticky.test('a'), sticky.test('a'), sticky.test('a')); // -> true false true
console.log(/a/.test('a'), /a/.test('a')); // -> true true  (no g flag, no state)
// 6
const html = '<b>one</b><b>two</b>';
console.log(html.match(/<b>(.*?)<\/b>/g)); // -> [ '<b>one</b>', '<b>two</b>' ]
console.log(html.match(/<b>(.*)<\/b>/g)); // -> [ '<b>one</b><b>two</b>' ]
```

---

### Day 24: Dates, times and Intl

**Concept description**

A `Date` stores one moment as milliseconds since 1 January 1970 UTC. Pitfalls: **months are zero-based** (January is 0), parsing non-ISO strings is inconsistent, and the `getHours()` family uses the **local** time zone while `getUTCHours()` and friends use UTC. For stable results, store and transmit times as **ISO 8601** strings (`2024-03-15T10:30:00Z`, from `toISOString()`) or as millisecond timestamps, and convert to a local format only when displaying. Date arithmetic is arithmetic on milliseconds, but days are not always 24 hours across daylight saving changes, so use UTC for day counting. **`Intl.DateTimeFormat`** and **`Intl.NumberFormat`** format dates and numbers for a locale and time zone, and **`Intl.RelativeTimeFormat`** produces text such as "in 2 days". Always pass an explicit `timeZone` when you need reproducible output.

**How we will learn it**

1. Build dates in UTC and read their parts.
2. Meet the zero-based month trap.
3. Add days using milliseconds and with setUTCDate.
4. Count the days between two dates.
5. Format with Intl for two locales.

**Practice questions**

1. (Easy) Create 15 March 2024 at 10:30 UTC and print its ISO string and its UTC month number.
2. (Medium) Show that new Date(2024, 2, 15) is March and what new Date(2024, 0, 31) plus one month does with setMonth.
3. (Medium) Add 10 days to 2024-02-25 UTC and handle the leap year correctly.
4. (Medium) Write daysBetween(a, b) for two ISO date strings.
5. (Medium) Format one moment in the en-US and de-DE locales, in the Asia/Kolkata time zone.
6. (Medium) Print 'in 2 days' and 'yesterday' using Intl.RelativeTimeFormat.

**Answers**

```js
// 1
const d = new Date(Date.UTC(2024, 2, 15, 10, 30));
console.log(d.toISOString(), d.getUTCMonth()); // -> 2024-03-15T10:30:00.000Z 2
// 2
console.log(new Date(2024, 2, 15).getMonth()); // -> 2 (March; months start at 0)
const jan31 = new Date(Date.UTC(2024, 0, 31));
jan31.setUTCMonth(jan31.getUTCMonth() + 1);
console.log(jan31.toISOString().slice(0, 10)); // -> 2024-03-02 (February has no 31st, so it rolls over)
// 3
const start = new Date('2024-02-25T00:00:00Z');
start.setUTCDate(start.getUTCDate() + 10);
console.log(start.toISOString().slice(0, 10)); // -> 2024-03-06 (2024 is a leap year)
// 4
const daysBetween = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / 86_400_000);
console.log(daysBetween('2024-01-01', '2024-03-01')); // -> 60
// 5
const moment = new Date('2024-03-15T10:30:00Z');
for (const locale of ['en-US', 'de-DE']) {
  console.log(new Intl.DateTimeFormat(locale, { dateStyle: 'long', timeStyle: 'short', timeZone: 'Asia/Kolkata' }).format(moment));
}
// -> March 15, 2024 at 4:00 PM  /  15. März 2024 um 16:00
// 6
const rtf = new Intl.RelativeTimeFormat('en', { numeric: 'auto' });
console.log(rtf.format(2, 'day'), '|', rtf.format(-1, 'day')); // -> in 2 days | yesterday
```

---
## Module 4: Asynchronous JavaScript and Node.js

### Day 25: The event loop and timers

**Concept description**

JavaScript runs your code on **one thread**: one thing at a time. Slow work such as timers, files and network calls is handed to the runtime, which later puts a **callback** into a queue. The **event loop** takes the next queued callback and runs it, but only when the **call stack** (the code currently running) is empty. There are two main queues. **Macrotasks** (such as `setTimeout` and `setInterval` callbacks) run one per turn of the loop. **Microtasks** (promise callbacks and `queueMicrotask`) run **all together** after the current code finishes and before the next macrotask. In Node.js, `process.nextTick` callbacks run even earlier than promise callbacks in CommonJS files. Consequences: `setTimeout(fn, 0)` never runs immediately, a long synchronous loop **blocks** every timer and promise, and a timer delay is a minimum, not a guarantee.

**How we will learn it**

1. Predict the print order of a script mixing sync code, a timer and a promise.
2. Add queueMicrotask and process.nextTick and compare their positions.
3. Block the thread with a busy loop and measure the delay it causes.
4. Order several timers by their delays.
5. Start and stop an interval.

**Practice questions**

1. (Medium) Predict the order of: log A, setTimeout log B, Promise.then log C, log D.
2. (Medium) Add queueMicrotask and process.nextTick logs to the same script (in a CommonJS file) and give the order.
3. (Medium) Schedule a timer for 0 ms, then run a 50 ms busy loop. How late does the timer fire?
4. (Easy) Schedule timers for 20, 10 and 0 ms and show the order they run.
5. (Easy) Run an interval every 10 ms, and stop it after three ticks.
6. (Medium) Explain the output of three setTimeout calls inside a var loop.

**Answers**

```js
const log = [];
const done = (label) => setTimeout(() => console.log(label, log.join(' ')), 150);
// 1
log.push('A');
setTimeout(() => log.push('B'), 0);
Promise.resolve().then(() => log.push('C'));
log.push('D');
// 2  (this file is CommonJS, so nextTick runs before promise callbacks)
setTimeout(() => log.push('timeout'), 0);
queueMicrotask(() => log.push('microtask'));
process.nextTick(() => log.push('nextTick'));
Promise.resolve().then(() => log.push('promise'));
done('1+2 ->'); // -> 1+2 -> A D nextTick C microtask promise B timeout
// 3
const start = Date.now();
setTimeout(() => console.log('timer late by at least', Date.now() - start >= 50), 0); // -> true
while (Date.now() - start < 50) { /* busy loop blocks everything */ }
// 4
const order = [];
setTimeout(() => order.push('20ms'), 20);
setTimeout(() => order.push('10ms'), 10);
setTimeout(() => order.push('0ms'), 0);
setTimeout(() => console.log(order.join(' ')), 60); // -> 0ms 10ms 20ms
// 5
let ticks = 0;
const id = setInterval(() => {
  ticks++;
  if (ticks === 3) { clearInterval(id); console.log('stopped after', ticks); } // -> stopped after 3
}, 10);
// 6
const seen = [];
for (var i = 0; i < 3; i++) setTimeout(() => seen.push(i), 0);
setTimeout(() => console.log(seen), 30); // -> [ 3, 3, 3 ]  (the loop finished before any timer ran; var is shared)
```

---

### Day 26: Callbacks and promises

**Concept description**

A **callback** is a function you pass to be called later. Node's convention is the **error-first callback**: `callback(error, result)`. Nesting callbacks leads to deep, hard-to-read code. A **promise** is an object representing a value that is not ready yet. It is **pending**, then either **fulfilled** with a value or **rejected** with a reason, and it never changes again. `new Promise((resolve, reject) => { ... })` creates one. `.then(onFulfilled)` returns a **new** promise whose value is whatever your function returns, which is what makes **chaining** work. `.catch(onRejected)` handles an error from anywhere earlier in the chain, and `.finally(fn)` runs either way (its return value is ignored). Forgetting to `return` a value or promise inside `then` breaks the chain. A rejected promise nobody handles crashes modern Node with an unhandled rejection error. `util.promisify` converts an error-first callback function into one that returns a promise.

**How we will learn it**

1. Wrap setTimeout in a promise-returning delay.
2. Chain three then calls and follow the values.
3. Throw inside a then and watch catch handle it.
4. Promisify a callback function.
5. Reproduce and fix the forgotten-return bug.

**Practice questions**

1. (Easy) Write delay(ms, value) returning a promise that fulfils with value after ms.
2. (Medium) Chain thens that start with 1, add 1, multiply by 10 and print the final value.
3. (Medium) Show that a throw in the first then skips the next then and is handled by catch, and that finally still runs.
4. (Medium) Promisify an error-first function addLater(a, b, callback).
5. (Medium) Show the forgotten return bug and its fix.
6. (Medium) Create an already-rejected promise and handle it.

**Answers**

```js
const { promisify } = require('node:util');
async function main() {
  // 1
  const delay = (ms, value) => new Promise((resolve) => setTimeout(() => resolve(value), ms));
  console.log(await delay(10, 'ready')); // -> ready
  // 2
  const result = await Promise.resolve(1).then((n) => n + 1).then((n) => n * 10);
  console.log(result); // -> 20
  // 3
  const trace = [];
  await Promise.resolve()
    .then(() => { trace.push('first'); throw new Error('boom'); })
    .then(() => trace.push('skipped'))
    .catch((e) => trace.push(`caught ${e.message}`))
    .finally(() => trace.push('finally'));
  console.log(trace); // -> [ 'first', 'caught boom', 'finally' ]
  // 4
  function addLater(a, b, callback) {
    setTimeout(() => (typeof a !== 'number' ? callback(new Error('not a number')) : callback(null, a + b)), 5);
  }
  const addLaterAsync = promisify(addLater);
  console.log(await addLaterAsync(2, 3)); // -> 5
  await addLaterAsync('x', 1).catch((e) => console.log(e.message)); // -> not a number
  // 5
  const broken = await delay(5, 'a').then((v) => { delay(5, v + 'b'); }); // no return: result is lost
  console.log(broken); // -> undefined
  const fixed = await delay(5, 'a').then((v) => delay(5, v + 'b'));
  console.log(fixed); // -> ab
  // 6
  await Promise.reject(new Error('nope')).catch((e) => console.log('handled', e.message)); // -> handled nope
}
main();
```

---

### Day 27: async and await

**Concept description**

`async function` always returns a promise. Inside it, `await promise` pauses **that function** (not the whole program) until the promise settles, then gives you the fulfilled value or throws the rejection, so ordinary `try / catch / finally` works. It reads like synchronous code but is still built on promises. Two common mistakes. First, awaiting independent tasks one after another makes them **sequential** and slow; start them all first (`const a = f(); const b = g(); await a; await b`) or use `Promise.all` (Day 28). Second, `array.forEach(async ...)` does **not** wait: `forEach` ignores the returned promises. Use `for...of` with `await` to run in order, or `await Promise.all(array.map(async ...))` to run in parallel. **Async generators** (`async function*`) with `for await...of` read a stream of values that arrive over time, such as pages of results. ES modules also allow top-level `await`.

**How we will learn it**

1. Rewrite a promise chain with await.
2. Handle a rejected promise with try, catch and finally.
3. Time sequential versus parallel awaits.
4. Reproduce the forEach trap.
5. Read pages with an async generator.

**Practice questions**

1. (Easy) Rewrite fetchUser(1).then(getPosts).then(print) with async and await.
2. (Medium) Catch a rejection from await and run cleanup in finally.
3. (Medium) Run three 30 ms tasks sequentially and then in parallel, and compare the timings.
4. (Medium) Show why forEach(async) finishes too early and fix it two ways.
5. (Hard) Write an async generator that yields pages of numbers from a fake paged source, and read it with for await.

**Answers**

```js
const delay = (ms, value) => new Promise((resolve) => setTimeout(() => resolve(value), ms));
async function main() {
  // 1
  const fetchUser = async (id) => ({ id, name: 'Ada' });
  const getPosts = async (user) => [`post by ${user.name}`];
  const posts = await getPosts(await fetchUser(1));
  console.log(posts); // -> [ 'post by Ada' ]
  // 2
  async function risky() { await delay(5); throw new Error('failed'); }
  try { await risky(); } catch (e) { console.log('caught', e.message); } finally { console.log('cleanup'); }
  // 3
  let t = Date.now();
  await delay(30); await delay(30); await delay(30);
  const sequential = Date.now() - t;
  t = Date.now();
  await Promise.all([delay(30), delay(30), delay(30)]);
  const parallel = Date.now() - t;
  console.log(sequential >= 90, parallel < 80); // -> true true
  // 4
  const done = [];
  [1, 2, 3].forEach(async (n) => { await delay(10); done.push(n); });
  console.log(done.length); // -> 0  (forEach did not wait)
  await delay(40);
  const ordered = [];
  for (const n of [1, 2, 3]) { await delay(5); ordered.push(n); }
  const parallelResults = await Promise.all([1, 2, 3].map(async (n) => { await delay(5); return n * 2; }));
  console.log(ordered, parallelResults); // -> [ 1, 2, 3 ] [ 2, 4, 6 ]
  // 5
  async function* pages(total, size) {
    for (let start = 1; start <= total; start += size) {
      await delay(5);
      yield Array.from({ length: Math.min(size, total - start + 1) }, (_, i) => start + i);
    }
  }
  for await (const page of pages(7, 3)) console.log(page); // -> [ 1, 2, 3 ] [ 4, 5, 6 ] [ 7 ]
}
main();
```

---

### Day 28: Concurrency patterns

**Concept description**

Real programs run many asynchronous operations at once. `Promise.all([...])` waits for **all** to fulfil and rejects as soon as **one** rejects (fail fast). `Promise.allSettled` waits for all and reports each outcome as `{ status, value | reason }`, so one failure does not hide the others. `Promise.race` settles with the **first** promise to settle, which is the basis of a **timeout** (race the work against a timer that rejects). `Promise.any` fulfils with the first **fulfilment** and rejects with an `AggregateError` only if all reject. Running thousands of tasks at once can overwhelm a server, so a **concurrency limit** (a pool of workers) is common. `AbortController` provides a standard way to **cancel** work: you pass its `signal` to an operation and call `abort()`. A **retry with backoff** waits longer after each failure. `Promise.withResolvers()` returns `{ promise, resolve, reject }`, handy when the outcome is decided elsewhere.

**How we will learn it**

1. Compare all and allSettled with one failing task.
2. Build a timeout from race.
3. Use any, including the all-rejected case.
4. Write a pool that limits concurrency and measure the peak.
5. Cancel a wait with AbortController.
6. Retry with backoff and use withResolvers.

**Practice questions**

1. (Easy) Run three promises where one rejects through all and through allSettled, and show the difference.
2. (Medium) Write withTimeout(promise, ms) that rejects with a TimeoutError message if the promise is too slow.
3. (Medium) Use Promise.any to take the fastest success, and show the error when all fail.
4. (Hard) Write runPool(tasks, limit) that runs at most limit tasks at once, and prove the peak concurrency.
5. (Medium) Write a cancellable sleep(ms, signal) and cancel it.
6. (Hard) Write retry(fn, attempts, baseDelay) with exponential backoff, and write a deferred value with Promise.withResolvers.

**Answers**

```js
const delay = (ms, value) => new Promise((resolve) => setTimeout(() => resolve(value), ms));
const fail = (ms, msg) => new Promise((_, reject) => setTimeout(() => reject(new Error(msg)), ms));
async function main() {
  // 1
  try { await Promise.all([delay(5, 'a'), fail(5, 'bad'), delay(5, 'c')]); } catch (e) { console.log('all rejected:', e.message); }
  const settled = await Promise.allSettled([delay(5, 'a'), fail(5, 'bad')]);
  console.log(settled.map((r) => r.status)); // -> [ 'fulfilled', 'rejected' ]
  // 2
  const withTimeout = (promise, ms) => Promise.race([promise, new Promise((_, reject) => setTimeout(() => reject(new Error(`Timed out after ${ms}ms`)), ms))]);
  console.log(await withTimeout(delay(5, 'fast'), 50)); // -> fast
  await withTimeout(delay(100, 'slow'), 20).catch((e) => console.log(e.message)); // -> Timed out after 20ms
  // 3
  console.log(await Promise.any([fail(5, 'x'), delay(20, 'winner'), delay(40, 'later')])); // -> winner
  await Promise.any([fail(5, 'x'), fail(6, 'y')]).catch((e) => console.log(e.constructor.name, e.errors.length)); // -> AggregateError 2
  // 4
  async function runPool(tasks, limit) {
    const results = new Array(tasks.length);
    let next = 0;
    let running = 0;
    let peak = 0;
    async function worker() {
      while (next < tasks.length) {
        const i = next++;
        running++;
        peak = Math.max(peak, running);
        results[i] = await tasks[i]();
        running--;
      }
    }
    await Promise.all(Array.from({ length: Math.min(limit, tasks.length) }, worker));
    return { results, peak };
  }
  const tasks = Array.from({ length: 6 }, (_, i) => () => delay(10, i * 10));
  const { results, peak } = await runPool(tasks, 2);
  console.log(results, peak); // -> [ 0, 10, 20, 30, 40, 50 ] 2
  // 5
  const sleep = (ms, signal) => new Promise((resolve, reject) => {
    const timer = setTimeout(resolve, ms);
    signal?.addEventListener('abort', () => { clearTimeout(timer); reject(signal.reason); }, { once: true });
  });
  const controller = new AbortController();
  const waiting = sleep(1000, controller.signal).catch((e) => `cancelled: ${e.name}`);
  controller.abort();
  console.log(await waiting); // -> cancelled: AbortError
  // 6
  async function retry(fn, attempts, baseDelay) {
    let lastError;
    for (let i = 0; i < attempts; i++) {
      try { return await fn(i + 1); } catch (e) { lastError = e; if (i < attempts - 1) await delay(baseDelay * 2 ** i); }
    }
    throw lastError;
  }
  console.log(await retry(async (n) => { if (n < 3) throw new Error('flaky'); return `ok on attempt ${n}`; }, 5, 5)); // -> ok on attempt 3
  const { promise, resolve } = Promise.withResolvers();
  setTimeout(() => resolve('decided elsewhere'), 5);
  console.log(await promise); // -> decided elsewhere
}
main();
```

---

### Day 29: HTTP and fetch

**Concept description**

`fetch(url, options)` makes an HTTP request and returns a promise for a `Response`. It is built into Node.js and browsers. Two surprises: `fetch` **only rejects on network failure**, not on HTTP errors, so a 404 or 500 still fulfils and you must check `response.ok` (true for status 200 to 299) yourself; and the body is read with another promise (`await response.json()` or `.text()`), and only once. To send data, set `method`, `headers` and a string `body` (for JSON, `JSON.stringify(...)` and the header `Content-Type: application/json`). Build URLs safely with `URL` and `URLSearchParams`, which encode special characters. `AbortSignal.timeout(ms)` aborts a request that takes too long and rejects with a `TimeoutError`. To practise without an internet connection, Node's `node:http` module can run a tiny **local server**; listening on port `0` lets the system pick a free port.

**How we will learn it**

1. Start a local server that returns JSON and fetch it.
2. Request a missing route and inspect the status without an exception.
3. POST a JSON body and read the echo.
4. Build a URL with query parameters.
5. Time out a slow request.
6. Wrap it all in a helper that throws on a bad status.

**Practice questions**

1. (Medium) Start a server returning { hello: 'world' } at /hello and fetch it.
2. (Easy) Fetch /missing and show that fetch resolves with ok false and status 404.
3. (Medium) POST { name: 'Ada' } as JSON to /echo and print what the server returns.
4. (Easy) Build a URL for https://example.com/search with q set to 'a&b c' and page 2.
5. (Medium) Make a request to a route that waits 200 ms with a 50 ms timeout signal.
6. (Medium) Write getJson(url) that throws an HttpError with the status for non-2xx responses.

**Answers**

```js
const http = require('node:http');
const server = http.createServer((req, res) => {
  if (req.url === '/hello') {
    res.setHeader('content-type', 'application/json');
    return res.end(JSON.stringify({ hello: 'world' }));
  }
  if (req.url === '/echo' && req.method === 'POST') {
    let body = '';
    req.on('data', (chunk) => (body += chunk));
    return req.on('end', () => { res.setHeader('content-type', 'application/json'); res.end(body); });
  }
  if (req.url === '/slow') return setTimeout(() => res.end('late'), 200);
  res.statusCode = 404;
  res.end('not found');
});
async function main() {
  await new Promise((resolve) => server.listen(0, resolve));
  const base = `http://localhost:${server.address().port}`;
  // 1
  const hello = await fetch(`${base}/hello`);
  console.log(hello.status, await hello.json()); // -> 200 { hello: 'world' }
  // 2
  const missing = await fetch(`${base}/missing`);
  console.log(missing.ok, missing.status, await missing.text()); // -> false 404 not found
  // 3
  const echoed = await fetch(`${base}/echo`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: 'Ada' }),
  });
  console.log(await echoed.json()); // -> { name: 'Ada' }
  // 4
  const url = new URL('https://example.com/search');
  url.searchParams.set('q', 'a&b c');
  url.searchParams.set('page', 2);
  console.log(url.href); // -> https://example.com/search?q=a%26b+c&page=2
  // 5
  try { await fetch(`${base}/slow`, { signal: AbortSignal.timeout(50) }); } catch (e) { console.log(e.name); } // -> TimeoutError
  // 6
  class HttpError extends Error { constructor(status) { super(`HTTP ${status}`); this.status = status; } }
  async function getJson(u) {
    const res = await fetch(u);
    if (!res.ok) throw new HttpError(res.status);
    return res.json();
  }
  console.log(await getJson(`${base}/hello`)); // -> { hello: 'world' }
  await getJson(`${base}/missing`).catch((e) => console.log(e.message, e.status)); // -> HTTP 404 404
  server.close();
}
main();
```

---

### Day 30: Node.js essentials

**Concept description**

Node.js is JavaScript outside the browser, with modules for the operating system. `process.argv` holds command-line arguments (`util.parseArgs` parses them), `process.env` holds environment variables (always strings), and `process.exitCode = 1` signals failure to the shell. `node:path` builds file paths portably, and `node:fs/promises` reads, writes, lists and inspects files with promises. Prefer the promise API over the synchronous one, because synchronous calls block the event loop. `EventEmitter` from `node:events` is the basis of much of Node: `on` (every time), `once`, `emit` and `off`; an `error` event with no listener throws. **Streams** process data piece by piece instead of loading it all, so large files do not exhaust memory; `stream.pipeline` connects streams and propagates errors. A `Buffer` holds raw bytes and converts to and from text encodings such as hex and base64.

**How we will learn it**

1. Write, append, read, stat and list files in a temporary folder.
2. Parse a list of command-line arguments with parseArgs.
3. Use an EventEmitter with on, once and off.
4. Build a small stream pipeline with a transform.
5. Convert text to base64 and back with Buffer.
6. Read configuration from environment variables safely.

**Practice questions**

1. (Medium) In a temporary folder, write a file, append a line, read it back, report its size, and list the folder.
2. (Medium) Parse ['--name', 'Ada', '--verbose', 'input.txt'] into options and positional values.
3. (Medium) Use an EventEmitter to emit 'order' twice with a once listener and an on listener, and remove a listener with off.
4. (Hard) Use pipeline with Readable.from, a Transform that uppercases, and a Writable that collects the text.
5. (Easy) Encode 'Hello' as hex and base64 and decode the base64 back.
6. (Medium) Read PORT from the environment as a number with default 3000, rejecting invalid values.

**Answers**

```js
const fs = require('node:fs/promises');
const path = require('node:path');
const os = require('node:os');
const { parseArgs } = require('node:util');
const { EventEmitter } = require('node:events');
const { Readable, Transform, Writable } = require('node:stream');
const { pipeline } = require('node:stream/promises');
async function main() {
  // 1
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'node-'));
  const file = path.join(dir, 'notes.txt');
  await fs.writeFile(file, 'first line\n');
  await fs.appendFile(file, 'second line\n');
  console.log(JSON.stringify(await fs.readFile(file, 'utf8'))); // -> "first line\nsecond line\n"
  console.log((await fs.stat(file)).size, await fs.readdir(dir)); // -> 23 [ 'notes.txt' ]
  await fs.rm(dir, { recursive: true });
  // 2
  const { values, positionals } = parseArgs({
    args: ['--name', 'Ada', '--verbose', 'input.txt'],
    options: { name: { type: 'string' }, verbose: { type: 'boolean' } },
    allowPositionals: true,
  });
  console.log(values, positionals); // -> [Object: null prototype] { name: 'Ada', verbose: true } [ 'input.txt' ]
  // 3
  const bus = new EventEmitter();
  const seen = [];
  const always = (id) => seen.push(`on:${id}`);
  bus.on('order', always);
  bus.once('order', (id) => seen.push(`once:${id}`));
  bus.emit('order', 1);
  bus.off('order', always);
  bus.emit('order', 2);
  console.log(seen); // -> [ 'on:1', 'once:1' ]
  // 4
  let collected = '';
  await pipeline(
    Readable.from(['stream', ' ', 'data']),
    new Transform({ transform(chunk, _enc, cb) { cb(null, chunk.toString().toUpperCase()); } }),
    new Writable({ write(chunk, _enc, cb) { collected += chunk; cb(); } }),
  );
  console.log(collected); // -> STREAM DATA
  // 5
  console.log(Buffer.from('Hello').toString('hex'), Buffer.from('Hello').toString('base64')); // -> 48656c6c6f SGVsbG8=
  console.log(Buffer.from('SGVsbG8=', 'base64').toString('utf8')); // -> Hello
  // 6
  function readPort(env) {
    if (env.PORT === undefined) return 3000;
    const port = Number(env.PORT);
    if (!Number.isInteger(port) || port < 1 || port > 65535) throw new RangeError(`Invalid PORT: ${env.PORT}`);
    return port;
  }
  console.log(readPort({}), readPort({ PORT: '8080' })); // -> 3000 8080
  try { readPort({ PORT: 'abc' }); } catch (e) { console.log(e.message); } // -> Invalid PORT: abc
}
main();
```

---

### Day 31: Checkpoint 4, Asynchronous JavaScript

**Concept description**

No new concepts. You combine Days 25 to 30: the event loop, promises, async and await, concurrency patterns and Node's built-in modules. Spend about 10 minutes per problem and revisit the matching day for anything that runs long.

**How we will learn it**

1. Solve each problem without looking at the answers, predicting the output first.
2. Test each solution with at least one slow case and one failing case.
3. Re-read the matching day for any problem that took over 10 minutes.

**Practice questions**

1. (Medium) Write debounce(fn, wait) that runs fn only after calls have stopped for wait milliseconds, and test it.
2. (Hard) Write mapLimit(items, limit, asyncFn) that keeps result order while running at most limit calls at once.
3. (Medium) Write a SerialQueue whose add(job) runs jobs strictly one at a time and returns each job's promise.
4. (Medium) Use events.once to wait for a 'ready' event from an emitter.
5. (Hard) Write fetchWithFallback(urls) using only async functions that returns the first success in list order and throws an AggregateError if all fail.
6. (Hard) Write memoizeAsync(fn) that shares one in-flight promise between simultaneous callers and removes failed results from the cache.

**Answers**

```js
const { EventEmitter, once } = require('node:events');
const delay = (ms, value) => new Promise((resolve) => setTimeout(() => resolve(value), ms));
async function main() {
  // 1
  function debounce(fn, wait) {
    let timer;
    return (...args) => { clearTimeout(timer); timer = setTimeout(() => fn(...args), wait); };
  }
  const calls = [];
  const debounced = debounce((v) => calls.push(v), 20);
  debounced('a'); debounced('b'); debounced('c');
  await delay(60);
  console.log(calls); // -> [ 'c' ]
  // 2
  async function mapLimit(items, limit, asyncFn) {
    const results = new Array(items.length);
    let next = 0;
    let running = 0;
    let peak = 0;
    const worker = async () => {
      while (next < items.length) {
        const i = next++;
        running++; peak = Math.max(peak, running);
        results[i] = await asyncFn(items[i], i);
        running--;
      }
    };
    await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker));
    return { results, peak };
  }
  const mapped = await mapLimit([30, 10, 20, 5], 2, async (ms) => { await delay(ms); return ms * 2; });
  console.log(mapped); // -> { results: [ 60, 20, 40, 10 ], peak: 2 }
  // 3
  class SerialQueue {
    #tail = Promise.resolve();
    add(job) {
      const result = this.#tail.then(job);
      this.#tail = result.catch(() => {});
      return result;
    }
  }
  const queue = new SerialQueue();
  const order = [];
  const jobs = [queue.add(async () => { await delay(30); order.push('slow'); }),
                queue.add(async () => { order.push('fast'); })];
  await Promise.all(jobs);
  console.log(order); // -> [ 'slow', 'fast' ]  (one at a time, in the order added)
  // 4
  const emitter = new EventEmitter();
  setTimeout(() => emitter.emit('ready', 'all systems go'), 10);
  const [message] = await once(emitter, 'ready');
  console.log(message); // -> all systems go
  // 5
  async function fetchWithFallback(sources) {
    const errors = [];
    for (const source of sources) {
      try { return await source(); } catch (e) { errors.push(e); }
    }
    throw new AggregateError(errors, 'All sources failed');
  }
  const bad = async () => { throw new Error('down'); };
  console.log(await fetchWithFallback([bad, async () => 'backup', async () => 'never'])); // -> backup
  await fetchWithFallback([bad, bad]).catch((e) => console.log(e.message, e.errors.length)); // -> All sources failed 2
  // 6
  function memoizeAsync(fn) {
    const cache = new Map();
    return (key) => {
      if (!cache.has(key)) {
        const promise = fn(key).catch((e) => { cache.delete(key); throw e; });
        cache.set(key, promise);
      }
      return cache.get(key);
    };
  }
  let loads = 0;
  const load = memoizeAsync(async (k) => { loads++; await delay(10); return k.toUpperCase(); });
  console.log(await Promise.all([load('a'), load('a'), load('a')]), loads); // -> [ 'A', 'A', 'A' ] 1
}
main();
```

---
## Module 5: TypeScript fundamentals

From here on, every answer block is TypeScript. Save practice files with a `.ts` extension and check them with `npx tsc --noEmit --strict file.ts`. Lines marked `@ts-expect-error` are **deliberate** errors: they show the mistake TypeScript catches, and the directive itself tells the compiler you expect an error on the next line (it becomes an error if the line is ever fixed).

### Day 32: Why TypeScript, setup and your first types

**Concept description**

TypeScript adds a **static type system** to JavaScript: the compiler reads your code **without running it** and reports mistakes such as calling a function with the wrong kind of argument or reading a property that might not exist. The types are then **erased**, so the compiled JavaScript contains none of them, and **nothing is checked at runtime**. A type annotation follows a colon: `let age: number`, `function add(a: number, b: number): number`. Often you need not write the type, because TypeScript **infers** it from the value: `const n = 5` has the literal type `5`, while `let m = 5` has type `number` because it can change. Turn on `"strict": true` in `tsconfig.json`; it enables the checks that catch the most bugs (including null checking). Create a config with `npx tsc --init`. Remember that data from outside your program (JSON, user input, network responses) is only as typed as you check it.

**How we will learn it**

1. Annotate a function and trigger a type error on purpose.
2. Watch type erasure: a wrong value still flows at runtime when you cast.
3. Compare inferred types of const and let.
4. Write a sensible tsconfig.
5. Use optional and default parameters and the void return type.

**Practice questions**

1. (Easy) Write add(a, b) with number types and show the error for add('1', 2).
2. (Medium) Parse JSON text into a variable annotated as number with a cast, and show the runtime value is still a string.
3. (Easy) Show the inferred types of const n = 5 and let m = 5 by trying to assign to them.
4. (Easy) Give a minimal tsconfig.json for a Node project using strict mode.
5. (Medium) Write log(message, level = 'info', times?) with a default and an optional parameter, returning void.

**Answers**

```ts
// 1
function add(a: number, b: number): number {
  return a + b;
}
// @ts-expect-error  Argument of type 'string' is not assignable to parameter of type 'number'
add('1', 2);
console.log(add(1, 2)); // -> 3
// 2  types are erased, so the cast only silences the compiler
const parsed = JSON.parse('"hello"') as number;
console.log(typeof parsed); // -> string
// 3
const n = 5; // type 5 (a literal), because a const cannot change
let m = 5; // type number
m = 6;
try {
  // @ts-expect-error  Cannot assign to 'n' because it is a constant
  n = 6;
} catch (e) {
  console.log((e as Error).name); // -> TypeError (JavaScript also refuses at runtime)
}
// 5
function log(message: string, level: string = 'info', times?: number): void {
  for (let i = 0; i < (times ?? 1); i++) console.log(`[${level}] ${message}`);
}
log('start'); // -> [info] start
log('retry', 'warn', 2); // -> [warn] retry (twice)
```

```json
// 4  tsconfig.json
{
  "compilerOptions": {
    "target": "es2022",
    "module": "nodenext",
    "strict": true,
    "outDir": "dist",
    "skipLibCheck": true
  },
  "include": ["src"]
}
```

---

### Day 33: Basic types, any, unknown and never

**Concept description**

The basic annotations are `string`, `number`, `boolean`, `bigint`, `symbol`, `null`, `undefined`, arrays (`number[]` or `Array<number>`), **tuples** (fixed-length, position-typed arrays such as `[string, number]`) and `object`. With strict null checking, `null` and `undefined` are **not** part of other types, so `string` cannot be null; write `string | null` when it can. Three special types matter. **`any`** turns type checking off for a value, which defeats the purpose of TypeScript, so avoid it. **`unknown`** means "some value I know nothing about yet": you may hold it but must **narrow** it (check its type) before using it, making it the safe replacement for `any`. **`never`** is the type of something that cannot happen (a function that always throws, or a branch that is impossible). A **type assertion** (`value as Type`) tells the compiler to trust you and is unchecked, and `!` after an expression asserts non-null, so use both sparingly. For a fixed set of options, prefer a union of string literals or an `as const` object over `enum`.

**How we will learn it**

1. Type arrays and a tuple, including a readonly array.
2. Compare any with unknown.
3. Handle a value that may be null.
4. Write a function returning never.
5. See why assertions are risky.
6. Model a fixed set of options three ways.

**Practice questions**

1. (Easy) Declare a number array, a [string, number] tuple and a ReadonlyArray, and show the error for pushing onto the readonly one.
2. (Medium) Write describe(input: unknown) that returns a message for numbers and strings and 'unknown' otherwise, and show that using unknown directly fails.
3. (Medium) Write firstLetter(text: string | null) that returns an uppercase letter or an empty string.
4. (Medium) Write fail(message): never and use it in a function so that the return type stays string.
5. (Medium) Show an unsafe assertion that compiles and then crashes at runtime.
6. (Medium) Define Status three ways: an enum, a union of literals and an as const object with a derived type.

**Answers**

```ts
// 1
const scores: number[] = [90, 80];
const pair: [string, number] = ['age', 36];
const frozen: readonly number[] = [1, 2];
// @ts-expect-error  Property 'push' does not exist on type 'readonly number[]'
frozen.push(3);
console.log(scores, pair, frozen);
// 2
function describe(input: unknown): string {
  // @ts-expect-error  'input' is of type 'unknown'
  const unusable = () => input.toFixed(2); // never called: the compiler already rejected it
  if (typeof input === 'number') return `number ${input.toFixed(1)}`;
  if (typeof input === 'string') return `string "${input}"`;
  return 'unknown';
}
console.log(describe(3), describe('hi'), describe(null)); // -> number 3.0 string "hi" unknown
// 3
function firstLetter(text: string | null): string {
  return text ? text[0].toUpperCase() : '';
}
console.log(firstLetter('ada'), JSON.stringify(firstLetter(null))); // -> A ""
// 4
function fail(message: string): never {
  throw new Error(message);
}
function requireName(name: string | undefined): string {
  return name ?? fail('name is required');
}
console.log(requireName('Ada')); // -> Ada
// 5
const data = JSON.parse('{}') as { name: string };
try { console.log(data.name.toUpperCase()); } catch (e) { console.log((e as Error).name); } // -> TypeError
// 6
enum StatusEnum { Active, Inactive } // generates runtime code
type StatusUnion = 'active' | 'inactive'; // erased at runtime
const Status = { Active: 'active', Inactive: 'inactive' } as const;
type StatusValue = (typeof Status)[keyof typeof Status]; // 'active' | 'inactive'
const s: StatusValue = Status.Active;
console.log(StatusEnum.Active, s as StatusUnion); // -> 0 active
```

---

### Day 34: Object types, interfaces and type aliases

**Concept description**

Describe the shape of an object with an **interface** or a **type alias**. Properties can be **optional** (`age?: number`) or **`readonly`**. TypeScript is **structurally typed**: a value fits a type if it has the required shape, regardless of its name or class. One exception is the **excess property check**: an object literal assigned directly to a typed target must not contain extra properties, which catches typos. An **index signature** (`{ [key: string]: number }`) describes objects used as dictionaries. Interfaces can `extend` other interfaces, and **intersection types** (`A & B`) combine types. Interfaces can also be reopened and **merged** by declaring the same name twice, while type aliases cannot, but a type alias can name unions, tuples and primitives, which interfaces cannot. A common rule of thumb: use `interface` for object shapes that others may extend and `type` for everything else; be consistent.

**How we will learn it**

1. Define an interface with optional and readonly members.
2. Trigger and then avoid the excess property check.
3. Extend an interface and build an intersection.
4. Type a dictionary with an index signature.
5. Add function members to an interface.
6. Merge two declarations of one interface.

**Practice questions**

1. (Easy) Define User with id (readonly), name and optional email, create one and show the readonly error.
2. (Medium) Show the excess property error for a literal, and why the same extra property is accepted through a variable.
3. (Medium) Define Employee as an extension of User with a salary, and Timestamped & User as an intersection.
4. (Easy) Type a word-count dictionary and read a missing key.
5. (Medium) Define a Calculator interface with one method and one property holding a function.
6. (Medium) Merge two interface Config declarations and use the combined type.

**Answers**

```ts
// 1
interface User {
  readonly id: number;
  name: string;
  email?: string;
}
const u: User = { id: 1, name: 'Ada' };
// @ts-expect-error  Cannot assign to 'id' because it is a read-only property
u.id = 2;
console.log(u.email ?? 'no email'); // -> no email
// 2
// @ts-expect-error  Object literal may only specify known properties, and 'nmae' does not exist in type 'User'
const typo: User = { id: 2, name: 'Bob', nmae: 'oops' };
const extra = { id: 3, name: 'Cy', admin: true };
const ok: User = extra; // fine: not a fresh object literal, so no excess check
console.log(ok.name);
// 3
interface Employee extends User {
  salary: number;
}
type Timestamped = { createdAt: Date };
type AuditedUser = Timestamped & User;
const e: Employee = { id: 4, name: 'Di', salary: 100 };
const audited: AuditedUser = { id: 5, name: 'Ed', createdAt: new Date(0) };
console.log(e.salary, audited.createdAt.toISOString()); // -> 100 1970-01-01T00:00:00.000Z
// 4
const words: { [word: string]: number } = { the: 3, cat: 1 };
const missing: number = words['dog']; // typed as number, but really undefined at runtime
console.log(missing); // -> undefined
// 5
interface Calculator {
  name: string;
  add(a: number, b: number): number;
  op: (a: number, b: number) => number;
}
const calc: Calculator = { name: 'basic', add: (a, b) => a + b, op: (a, b) => a * b };
console.log(calc.add(2, 3), calc.op(2, 3)); // -> 5 6
// 6
interface Config { host: string }
interface Config { port: number }
const cfg: Config = { host: 'localhost', port: 80 };
console.log(cfg); // -> { host: 'localhost', port: 80 }
```

---

### Day 35: Unions, literal types and narrowing

**Concept description**

A **union** type `A | B` says a value is one of several types. A **literal type** is a single exact value: `'left'`, `42`, `true`. Unions of literals model a fixed set of choices: `type Direction = 'left' | 'right'`. With a union you may only use what is **common to all members** until you **narrow** it, meaning you prove which member you have. TypeScript narrows through `typeof` checks, `instanceof`, equality (`===`), truthiness checks, `Array.isArray`, the `in` operator (checks for a property), and your own **type predicate** functions (`x is string`). After the check, inside that branch, the compiler treats the value as the narrower type. In a `catch` block the error is `unknown`, so use `instanceof Error` to read its message safely.

**How we will learn it**

1. Accept a string or number and narrow with typeof.
2. Restrict a parameter to a literal union.
3. Narrow object unions with the in operator.
4. Narrow null with truthiness and equality.
5. Write a small type predicate to filter an array.
6. Narrow an unknown caught error.

**Practice questions**

1. (Easy) Write pad(value: string | number) that returns the value as a width-5 string, padded with zeros for numbers and spaces for strings.
2. (Easy) Write move(direction: Direction) with a literal union and show the error for 'up'.
3. (Medium) Write act(pet: Fish | Bird) that calls swim or fly after narrowing with in.
4. (Medium) Write length(text: string | null | undefined) returning 0 for missing text.
5. (Medium) Use a type predicate isString to turn (string | number)[] into string[].
6. (Medium) Write messageOf(e: unknown) that safely returns a message for any caught value.

**Answers**

```ts
// 1
function pad(value: string | number): string {
  return typeof value === 'number' ? String(value).padStart(5, '0') : value.padStart(5, ' ');
}
console.log(pad(42), JSON.stringify(pad('ab'))); // -> 00042 "   ab"
// 2
type Direction = 'left' | 'right';
function move(direction: Direction): string {
  return direction === 'left' ? 'turned left' : 'turned right';
}
// @ts-expect-error  Argument of type '"up"' is not assignable to parameter of type 'Direction'
move('up');
console.log(move('left')); // -> turned left
// 3
interface Fish { swim(): string }
interface Bird { fly(): string }
function act(pet: Fish | Bird): string {
  return 'swim' in pet ? pet.swim() : pet.fly();
}
console.log(act({ swim: () => 'swimming' }), act({ fly: () => 'flying' })); // -> swimming flying
// 4
function length(text: string | null | undefined): number {
  if (text == null) return 0; // == null covers both null and undefined
  return text.length;
}
console.log(length('abc'), length(null), length(undefined)); // -> 3 0 0
// 5
const isString = (x: unknown): x is string => typeof x === 'string';
const mixed: (string | number)[] = ['a', 1, 'b', 2];
const onlyStrings: string[] = mixed.filter(isString);
console.log(onlyStrings); // -> [ 'a', 'b' ]
// 6
function messageOf(e: unknown): string {
  if (e instanceof Error) return e.message;
  if (typeof e === 'string') return e;
  return 'Unknown error';
}
try { throw new Error('boom'); } catch (e) { console.log(messageOf(e)); } // -> boom
try { throw 'plain text'; } catch (e) { console.log(messageOf(e)); } // -> plain text
```

---

### Day 36: Discriminated unions and exhaustive checks

**Concept description**

A **discriminated union** is a union of object types that share one property, the **discriminant**, whose literal value tells the members apart, for example `{ kind: 'circle', radius: number } | { kind: 'square', side: number }`. A `switch` on `kind` narrows each case automatically. This pattern models real states precisely: a request is `loading`, or `success` with data, or `error` with a message, and impossible combinations (like success **and** an error) cannot be written. For **exhaustiveness**, add a `default` branch that assigns the value to `never` (an `assertNever` helper): if you later add a new member and forget to handle it, the compiler reports an error at exactly that spot. This turns "did I handle every case?" from a code-review question into a compile-time guarantee. The same idea gives a `Result<T, E>` type for operations that can fail without exceptions.

**How we will learn it**

1. Write a Shape union and an area function with assertNever.
2. Add a new variant and see the compiler flag the missing case.
3. Model loading, success and error states for any data type.
4. Build a Result type with helper functions.
5. Write a reducer over an action union.

**Practice questions**

1. (Medium) Define Shape with circle and rectangle variants and write area(shape) using switch and assertNever.
2. (Medium) Show that adding a triangle variant without updating the switch is a compile error.
3. (Medium) Define AsyncState<T> with idle, loading, success and error states and write render(state).
4. (Medium) Define Result<T, E> with ok and err constructors and write unwrapOr.
5. (Hard) Write a cart reducer for add, remove and clear actions.

**Answers**

```ts
// 1
type Shape =
  | { kind: 'circle'; radius: number }
  | { kind: 'rectangle'; width: number; height: number };
function assertNever(value: never): never {
  throw new Error(`Unhandled case: ${JSON.stringify(value)}`);
}
function area(shape: Shape): number {
  switch (shape.kind) {
    case 'circle': return Math.PI * shape.radius ** 2;
    case 'rectangle': return shape.width * shape.height;
    default: return assertNever(shape);
  }
}
console.log(area({ kind: 'rectangle', width: 2, height: 3 }), area({ kind: 'circle', radius: 1 }).toFixed(2)); // -> 6 3.14
// 2  the triangle variant is added, and the unchanged switch no longer compiles
type Shape2 = Shape | { kind: 'triangle'; base: number; height: number };
function area2(shape: Shape2): number {
  switch (shape.kind) {
    case 'circle': return Math.PI * shape.radius ** 2;
    case 'rectangle': return shape.width * shape.height;
    default:
      // @ts-expect-error  Argument of type '{ kind: "triangle"; ... }' is not assignable to parameter of type 'never'
      return assertNever(shape);
  }
}
// area2 is never called: at runtime a triangle would reach assertNever and throw, which is why the compiler error matters
console.log(typeof area2); // -> function
// 3
type AsyncState<T> =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; data: T }
  | { status: 'error'; message: string };
function render(state: AsyncState<string[]>): string {
  switch (state.status) {
    case 'idle': return 'Nothing yet';
    case 'loading': return 'Loading...';
    case 'success': return `Loaded ${state.data.length} items`;
    case 'error': return `Failed: ${state.message}`;
    default: return assertNever(state);
  }
}
console.log(render({ status: 'success', data: ['a', 'b'] }), '|', render({ status: 'error', message: 'offline' }));
// -> Loaded 2 items | Failed: offline
// 4
type Result<T, E = string> = { ok: true; value: T } | { ok: false; error: E };
const ok = <T>(value: T): Result<T, never> => ({ ok: true, value });
const err = <E>(error: E): Result<never, E> => ({ ok: false, error });
function unwrapOr<T, E>(result: Result<T, E>, fallback: T): T {
  return result.ok ? result.value : fallback;
}
function divide(a: number, b: number): Result<number> {
  return b === 0 ? err('division by zero') : ok(a / b);
}
console.log(unwrapOr(divide(6, 3), -1), unwrapOr(divide(1, 0), -1)); // -> 2 -1
// 5
interface Item { id: number; qty: number }
type Action =
  | { type: 'add'; id: number }
  | { type: 'remove'; id: number }
  | { type: 'clear' };
function cart(state: Item[], action: Action): Item[] {
  switch (action.type) {
    case 'add': {
      const existing = state.find((i) => i.id === action.id);
      return existing
        ? state.map((i) => (i.id === action.id ? { ...i, qty: i.qty + 1 } : i))
        : [...state, { id: action.id, qty: 1 }];
    }
    case 'remove': return state.filter((i) => i.id !== action.id);
    case 'clear': return [];
    default: return assertNever(action);
  }
}
const actions: Action[] = [{ type: 'add', id: 1 }, { type: 'add', id: 1 }, { type: 'add', id: 2 }, { type: 'remove', id: 2 }];
console.log(actions.reduce(cart, [])); // -> [ { id: 1, qty: 2 } ]
```

---

### Day 37: Functions in TypeScript

**Concept description**

Annotate parameters and, usually, let the **return type** be inferred (annotate it explicitly for public functions, to document intent and catch accidents). A **function type** is written `(a: number, b: number) => number`, and `type Comparator<T> = (a: T, b: T) => number` names it. Optional parameters use `?` and must come after required ones. **Rest parameters** have array or tuple types. **Overloads** let one function accept different argument shapes and return different types: write several signatures, then one implementation signature that is not visible to callers. A **`this` parameter** (a fake first parameter named `this`) types what `this` is inside a function. A callback typed as returning `void` may in fact return something, which is ignored. Utility types `Parameters<typeof fn>` and `ReturnType<typeof fn>` extract a function's types, so they never drift out of sync.

**How we will learn it**

1. Name a function type and implement it.
2. Write overloads with different return types.
3. Type rest parameters as a tuple.
4. Type a callback parameter.
5. Type this.
6. Extract parameter and return types.

**Practice questions**

1. (Easy) Define Comparator<T> and write a byLength comparator for strings.
2. (Medium) Write toggle(x) as overloads: a string returns a number (its length), a number returns a string of that many stars.
3. (Medium) Write logAll(label: string, ...values: number[]) and a function taking the tuple [string, number] as rest args.
4. (Medium) Write forEachItem<T>(items: T[], callback: (item: T, index: number) => void).
5. (Medium) Write a function with a this: { name: string } parameter, and show the error when it is called without one.
6. (Easy) Get the parameter and return types of an existing function with Parameters and ReturnType.

**Answers**

```ts
// 1
type Comparator<T> = (a: T, b: T) => number;
const byLength: Comparator<string> = (a, b) => a.length - b.length;
console.log(['ccc', 'a', 'bb'].toSorted(byLength)); // -> [ 'a', 'bb', 'ccc' ]
// 2
function toggle(x: string): number;
function toggle(x: number): string;
function toggle(x: string | number): number | string {
  return typeof x === 'string' ? x.length : '*'.repeat(x);
}
const n: number = toggle('hello');
const s: string = toggle(3);
console.log(n, s); // -> 5 ***
// 3
function logAll(label: string, ...values: number[]): string {
  return `${label}: ${values.join(', ')}`;
}
function describe(...args: [string, number]): string {
  const [name, age] = args;
  return `${name} is ${age}`;
}
console.log(logAll('nums', 1, 2, 3), '|', describe('Ada', 36)); // -> nums: 1, 2, 3 | Ada is 36
// 4
function forEachItem<T>(items: T[], callback: (item: T, index: number) => void): void {
  for (let i = 0; i < items.length; i++) callback(items[i], i);
}
forEachItem(['a', 'b'], (item, index) => console.log(index, item.toUpperCase())); // -> 0 A, 1 B
// 5
function shout(this: { name: string }): string {
  return this.name.toUpperCase();
}
console.log(shout.call({ name: 'ada' })); // -> ADA
try {
  // @ts-expect-error  The 'this' context of type 'void' is not assignable to method's 'this'
  shout();
} catch (e) {
  console.log((e as Error).name); // -> TypeError at runtime too
}
// 6
function createUser(name: string, age: number) {
  return { name, age, active: true };
}
type CreateArgs = Parameters<typeof createUser>; // [name: string, age: number]
type CreatedUser = ReturnType<typeof createUser>; // { name: string; age: number; active: boolean }
const args: CreateArgs = ['Ada', 36];
const user: CreatedUser = createUser(...args);
console.log(user); // -> { name: 'Ada', age: 36, active: true }
```

---

### Day 38: Generics

**Concept description**

A **generic** is a function, interface or class that works with a type chosen by the caller, written with a **type parameter** in angle brackets: `function first<T>(items: T[]): T | undefined`. It lets you keep type information that `any` would throw away: `first([1, 2])` is a `number | undefined`, and `first(['a'])` is a `string | undefined`. TypeScript usually **infers** the type argument from the call. A **constraint** restricts what is allowed: `T extends { length: number }` accepts anything with a length. `K extends keyof T` ties a key to an object type so that `getProperty(user, 'name')` returns exactly the type of `name`, and a wrong key is an error. Type parameters may have **defaults** (`<T = string>`) and a generic can have several parameters. Generic classes (`Stack<T>`) and interfaces (`Repository<T>`) work the same way. Rule of thumb: if a type parameter appears only once in a signature, you probably do not need it.

**How we will learn it**

1. Write identity and first and watch inference.
2. Add a constraint on length.
3. Tie a key to an object with keyof.
4. Write a generic Stack class.
5. Write a constrained generic interface and implement it.
6. Wrap a promise-returning function generically with a default.

**Practice questions**

1. (Easy) Write identity<T> and first<T> and check what types the compiler infers.
2. (Medium) Write longest<T extends { length: number }>(a: T, b: T) for strings and arrays, and show the error for numbers.
3. (Medium) Write getProperty<T, K extends keyof T>(obj, key) and show the error for a bad key.
4. (Medium) Write a generic Stack<T> with push, pop and peek.
5. (Medium) Write Repository<T extends { id: number }> with add and findById, implemented by an in-memory class.
6. (Hard) Write withRetry<T>(fn: () => Promise<T>, attempts: number = 3) preserving the result type, then use it.

**Answers**

```ts
// 1
function identity<T>(value: T): T { return value; }
function first<T>(items: T[]): T | undefined { return items[0]; }
const a = identity('text'); // string
const b = first([1, 2, 3]); // number | undefined
console.log(a, b); // -> text 1
// 2
function longest<T extends { length: number }>(x: T, y: T): T {
  return x.length >= y.length ? x : y;
}
console.log(longest('abc', 'de'), longest([1], [1, 2])); // -> abc [ 1, 2 ]
// @ts-expect-error  Argument of type 'number' is not assignable to parameter of type '{ length: number; }'
longest(1, 2);
// 3
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}
const user = { name: 'Ada', age: 36 };
const age: number = getProperty(user, 'age');
// @ts-expect-error  Argument of type '"email"' is not assignable to parameter of type '"name" | "age"'
getProperty(user, 'email');
console.log(age); // -> 36
// 4
class Stack<T> {
  private items: T[] = [];
  push(item: T): void { this.items.push(item); }
  pop(): T | undefined { return this.items.pop(); }
  peek(): T | undefined { return this.items[this.items.length - 1]; }
  get size(): number { return this.items.length; }
}
const stack = new Stack<number>();
stack.push(1); stack.push(2);
// @ts-expect-error  Argument of type 'string' is not assignable to parameter of type 'number'
const wrongPush = () => stack.push('3'); // never called: the compiler already rejected it
console.log(stack.pop(), stack.peek(), stack.size); // -> 2 1 1
// 5
interface Repository<T extends { id: number }> {
  add(item: T): void;
  findById(id: number): T | undefined;
}
class MemoryRepository<T extends { id: number }> implements Repository<T> {
  private store = new Map<number, T>();
  add(item: T): void { this.store.set(item.id, item); }
  findById(id: number): T | undefined { return this.store.get(id); }
}
const repo = new MemoryRepository<{ id: number; title: string }>();
repo.add({ id: 7, title: 'Generics' });
console.log(repo.findById(7)?.title, repo.findById(8)); // -> Generics undefined
// 6
async function withRetry<T>(fn: () => Promise<T>, attempts: number = 3): Promise<T> {
  let lastError: unknown;
  for (let i = 0; i < attempts; i++) {
    try { return await fn(); } catch (e) { lastError = e; }
  }
  throw lastError;
}
let tries = 0;
withRetry(async () => { tries++; if (tries < 2) throw new Error('flaky'); return 42; })
  .then((value: number) => console.log(value, tries)); // -> 42 2
```

---

### Day 39: Classes in TypeScript

**Concept description**

TypeScript adds to JavaScript classes: declared **properties**, **access modifiers** and more. `public` (the default), `protected` (this class and subclasses) and `private` restrict access, but these are **compile-time only**: at runtime a TypeScript `private` member is an ordinary property that JavaScript code can still reach, while `#field` is private at runtime too. **Parameter properties** (`constructor(private name: string)`) declare and assign a field in one step. `readonly` fields can be set only in the constructor. An **abstract class** cannot be instantiated and may declare abstract methods that subclasses must implement. A class can **implement** one or more interfaces, which checks that it has the right shape without inheriting anything. The `override` keyword marks a method that replaces a parent method, so a typo or a removed parent method becomes an error. Classes are also types: a class name can be used as the type of its instances.

**How we will learn it**

1. Use parameter properties and readonly.
2. Compare TypeScript private with #private at runtime.
3. Write an abstract base class and a subclass.
4. Implement an interface.
5. Use override.
6. Add a static factory to a generic class.

**Practice questions**

1. (Easy) Write Product using parameter properties with a readonly id, then show the error for reassigning it.
2. (Medium) Show that a private member is blocked by the compiler but readable at runtime through bracket notation, while #private is not.
3. (Medium) Write abstract Employee with an abstract pay() and a Salaried subclass, and show the error when instantiating the abstract class.
4. (Medium) Define interface Printable and a class implementing it.
5. (Medium) Use override in a subclass, and show the error when overriding a method that does not exist.
6. (Hard) Write class Box<T> with a private constructor and a static of(value) factory.

**Answers**

```ts
// 1
class Product {
  constructor(public readonly id: number, public name: string, private cost: number) {}
  price(markup: number): number { return this.cost * (1 + markup); }
}
const p = new Product(1, 'pen', 10);
// @ts-expect-error  Cannot assign to 'id' because it is a read-only property
p.id = 2;
console.log(p.name, p.price(0.5)); // -> pen 15
// 2
class Vault {
  private secret = 'tsPrivate';
  #hidden = 'hashPrivate';
  reveal(): string { return this.#hidden; }
}
const v = new Vault();
// @ts-expect-error  Property 'secret' is private and only accessible within class 'Vault'
v.secret;
console.log((v as any)['secret'], v.reveal()); // -> tsPrivate hashPrivate  (only # is private at runtime)
// 3
abstract class Employee {
  constructor(protected name: string) {}
  abstract pay(): number;
  summary(): string { return `${this.name} earns ${this.pay()}`; }
}
class Salaried extends Employee {
  constructor(name: string, private annual: number) { super(name); }
  pay(): number { return this.annual / 12; }
}
// @ts-expect-error  Cannot create an instance of an abstract class
new Employee('x');
console.log(new Salaried('Ada', 1200).summary()); // -> Ada earns 100
// 4
interface Printable { print(): string }
class Invoice implements Printable {
  constructor(private total: number) {}
  print(): string { return `Invoice: ${this.total}`; }
}
const printables: Printable[] = [new Invoice(5)];
console.log(printables.map((x) => x.print())); // -> [ 'Invoice: 5' ]
// 5
class Base { greet(): string { return 'hi'; } }
class Child extends Base {
  override greet(): string { return `${super.greet()} from child`; }
  // @ts-expect-error  This member cannot have an 'override' modifier because it is not declared in the base class
  override missing(): void {}
}
console.log(new Child().greet()); // -> hi from child
// 6
class Box<T> {
  private constructor(public readonly value: T) {}
  static of<T>(value: T): Box<T> { return new Box(value); }
  map<U>(fn: (value: T) => U): Box<U> { return Box.of(fn(this.value)); }
}
// @ts-expect-error  Constructor of class 'Box<T>' is private
new Box(1);
console.log(Box.of(2).map((n) => n * 10).value); // -> 20
```

---

### Day 40: Utility types, keyof, typeof and indexed access

**Concept description**

TypeScript ships generic helper types that transform other types, so you describe a shape once and derive the rest. `Partial<T>` makes every property optional, `Required<T>` makes all required, `Readonly<T>` makes all read-only, `Pick<T, 'a' | 'b'>` keeps chosen keys, `Omit<T, 'a'>` removes keys, and `Record<K, V>` builds an object type with keys `K` and values `V`. For unions: `Exclude<U, X>` removes members, `Extract<U, X>` keeps them and `NonNullable<T>` removes null and undefined. For functions: `ReturnType<F>`, `Parameters<F>` and `Awaited<Promise<T>>`. The operators behind them: `keyof T` is the union of a type's keys, `typeof value` (in a type position) is the type of an existing value, and `T[K]` is an **indexed access type** (the type of that property). `as const` freezes an object literal into its narrowest, read-only type, from which `keyof typeof obj` and `(typeof obj)[keyof typeof obj]` derive key and value unions without repeating them.

**How we will learn it**

1. Update an object with Partial.
2. Build a public type with Omit.
3. Build a complete lookup table with Record over a union.
4. Derive a key type from a constant.
5. Extract return and awaited types.
6. Filter a union with Exclude, Extract and NonNullable.

**Practice questions**

1. (Easy) Write update(user, changes: Partial<User>) that returns a new user.
2. (Medium) Derive PublicUser from User by omitting password, and write toPublic.
3. (Medium) Define Role as a union and permissions as Record<Role, string[]>, and show the error when one role is missing.
4. (Medium) From an as const object of routes, derive the union of route names and the union of paths.
5. (Medium) Get the type returned by an async function with Awaited and ReturnType.
6. (Easy) Starting from Shape kinds 'a' | 'b' | 'c' | null, derive three smaller unions.

**Answers**

```ts
interface User { id: number; name: string; email: string; password: string }
// 1
function update(user: User, changes: Partial<User>): User {
  return { ...user, ...changes };
}
const base: User = { id: 1, name: 'Ada', email: 'a@x.dev', password: 'secret' };
console.log(update(base, { name: 'Ada L.' }).name); // -> Ada L.
// 2
type PublicUser = Omit<User, 'password'>;
function toPublic(user: User): PublicUser {
  const { password, ...rest } = user;
  return rest;
}
console.log(toPublic(base)); // -> { id: 1, name: 'Ada', email: 'a@x.dev' }
// 3
type Role = 'admin' | 'editor' | 'viewer';
const permissions: Record<Role, string[]> = {
  admin: ['read', 'write', 'delete'],
  editor: ['read', 'write'],
  viewer: ['read'],
};
// @ts-expect-error  Property 'viewer' is missing in type '{ admin: string[]; editor: string[]; }'
const incomplete: Record<Role, string[]> = { admin: [], editor: [] };
console.log(permissions.editor); // -> [ 'read', 'write' ]
// 4
const routes = { home: '/', about: '/about', contact: '/contact' } as const;
type RouteName = keyof typeof routes; // 'home' | 'about' | 'contact'
type RoutePath = (typeof routes)[RouteName]; // '/' | '/about' | '/contact'
const go = (name: RouteName): RoutePath => routes[name];
console.log(go('about')); // -> /about
// 5
async function loadUser() { return { id: 1, name: 'Ada' }; }
type Loaded = Awaited<ReturnType<typeof loadUser>>; // { id: number; name: string }
const loaded: Loaded = { id: 2, name: 'Bob' };
console.log(loaded.name); // -> Bob
// 6
type Kind = 'a' | 'b' | 'c' | null;
type WithoutC = Exclude<Kind, 'c'>; // 'a' | 'b' | null
type OnlyAB = Extract<Kind, 'a' | 'b'>; // 'a' | 'b'
type Present = NonNullable<Kind>; // 'a' | 'b' | 'c'
const checks: [WithoutC, OnlyAB, Present] = [null, 'a', 'c'];
console.log(checks); // -> [ null, 'a', 'c' ]
```

---

### Day 41: Checkpoint 5, TypeScript fundamentals

**Concept description**

No new concepts. You combine Days 32 to 40: annotations, unknown, interfaces, unions, narrowing, discriminated unions, generics, classes and utility types. Spend about 10 minutes per problem. In strict mode, resist `any` and `as`: if you reach for one, ask what check or type parameter would remove the need.

**How we will learn it**

1. Solve each problem with strict mode on and no use of any.
2. Check that each wrong call you expect to fail is really reported by the compiler.
3. Re-read the matching day for any problem that took over 10 minutes.

**Practice questions**

1. (Medium) Write groupBy<T, K extends PropertyKey>(items: T[], key: (item: T) => K): Record<K, T[]>.
2. (Medium) Write pick<T, K extends keyof T>(obj: T, keys: K[]): Pick<T, K>.
3. (Hard) Write memoize<A extends unknown[], R>(fn: (...args: A) => R): (...args: A) => R keyed by the JSON of the arguments.
4. (Medium) Write mapResult<T, U, E>(result: Result<T, E>, fn: (value: T) => U): Result<U, E> using a discriminated union.
5. (Medium) Write parseUser(input: unknown): User | null that checks the shape without any assertion on the input.
6. (Hard) Convert this untyped JavaScript function to strict TypeScript: function total(items, taxRate) { return items.reduce((s, i) => s + i.price * i.qty, 0) * (1 + (taxRate || 0)); }

**Answers**

```ts
// 1
function groupBy<T, K extends PropertyKey>(items: T[], key: (item: T) => K): Record<K, T[]> {
  const out = {} as Record<K, T[]>;
  for (const item of items) {
    const k = key(item);
    (out[k] ??= []).push(item);
  }
  return out;
}
const byLen = groupBy(['a', 'bb', 'c', 'dd'], (w) => w.length);
console.log(byLen); // -> { '1': [ 'a', 'c' ], '2': [ 'bb', 'dd' ] }
// 2
function pick<T, K extends keyof T>(obj: T, keys: K[]): Pick<T, K> {
  const out = {} as Pick<T, K>;
  for (const k of keys) out[k] = obj[k];
  return out;
}
console.log(pick({ id: 1, name: 'Ada', admin: true }, ['id', 'name'])); // -> { id: 1, name: 'Ada' }
// 3
function memoize<A extends unknown[], R>(fn: (...args: A) => R): (...args: A) => R {
  const cache = new Map<string, R>();
  return (...args: A): R => {
    const key = JSON.stringify(args);
    if (!cache.has(key)) cache.set(key, fn(...args));
    return cache.get(key) as R;
  };
}
let calls = 0;
const slowAdd = (a: number, b: number): number => { calls++; return a + b; };
const fastAdd = memoize(slowAdd);
fastAdd(1, 2); fastAdd(1, 2); fastAdd(2, 3);
console.log(calls); // -> 2
// @ts-expect-error  Argument of type 'string' is not assignable to parameter of type 'number'
fastAdd('1', 2);
// 4
type Result<T, E> = { ok: true; value: T } | { ok: false; error: E };
function mapResult<T, U, E>(result: Result<T, E>, fn: (value: T) => U): Result<U, E> {
  return result.ok ? { ok: true, value: fn(result.value) } : result;
}
const doubled = mapResult<number, number, string>({ ok: true, value: 21 }, (n) => n * 2);
console.log(doubled); // -> { ok: true, value: 42 }
// 5
interface User { id: number; name: string }
function parseUser(input: unknown): User | null {
  if (typeof input !== 'object' || input === null) return null;
  if (!('id' in input) || !('name' in input)) return null;
  const { id, name } = input;
  return typeof id === 'number' && typeof name === 'string' ? { id, name } : null;
}
console.log(parseUser({ id: 1, name: 'Ada' }), parseUser({ id: '1' }), parseUser(null)); // -> { id: 1, name: 'Ada' } null null
// 6
interface LineItem { price: number; qty: number }
function total(items: LineItem[], taxRate: number = 0): number {
  return items.reduce((sum, item) => sum + item.price * item.qty, 0) * (1 + taxRate);
}
console.log(total([{ price: 10, qty: 2 }, { price: 5, qty: 1 }], 0.1)); // -> 27.500000000000004
```

---
## Module 6: Advanced TypeScript

### Day 42: Mapped types and template literal types

**Concept description**

A **mapped type** builds a new object type by looping over the keys of another: `{ [K in keyof T]: T[K] | null }` makes every property nullable. This is exactly how `Partial`, `Readonly` and `Pick` are written. Modifiers can be added or removed: `readonly` and `?` are added by default, and `-readonly` and `-?` remove them. **Key remapping** with `as` renames or filters keys while mapping: `[K in keyof T as \`get${Capitalize<K & string>}\`]`. **Template literal types** build string types from other string types, using the same backtick syntax as template strings: `` `${'left' | 'right'}-${'top' | 'bottom'}` `` produces all four combinations. Intrinsic helpers `Uppercase`, `Lowercase`, `Capitalize` and `Uncapitalize` transform string types. A mapped type can also be **recursive**, which gives types such as `DeepReadonly`. These tools let types stay in sync with data automatically instead of being copied by hand.

**How we will learn it**

1. Write Nullable with a mapped type.
2. Strip readonly and optional with minus modifiers.
3. Generate getter names with key remapping.
4. Combine string literal unions with a template literal type.
5. Write a recursive DeepReadonly.
6. Generate event handler names from an object type.

**Practice questions**

1. (Easy) Write Nullable<T> that allows null on every property, and use it for a form value.
2. (Medium) Write Mutable<T> (removes readonly) and Concrete<T> (removes optional) and show them on a type.
3. (Medium) Write Getters<T> producing getName, getAge from { name, age } and implement a matching object.
4. (Easy) Define Placement as every combination of 'left' | 'right' with 'top' | 'bottom'.
5. (Hard) Write DeepReadonly<T> and show that a nested write is an error.
6. (Hard) From { click: MouseEvent-like, key: KeyEvent-like } produce Handlers with onClick and onKey function properties.

**Answers**

```ts
// 1
type Nullable<T> = { [K in keyof T]: T[K] | null };
interface Form { name: string; age: number }
const draft: Nullable<Form> = { name: 'Ada', age: null };
console.log(draft); // -> { name: 'Ada', age: null }
// 2
interface Settings { readonly host: string; port?: number }
type Mutable<T> = { -readonly [K in keyof T]: T[K] };
type Concrete<T> = { [K in keyof T]-?: T[K] };
const editable: Mutable<Settings> = { host: 'a' };
editable.host = 'b';
const full: Concrete<Settings> = { host: 'a', port: 80 };
// @ts-expect-error  Property 'port' is missing in type '{ host: string; }' but required in type 'Concrete<Settings>'
const lacking: Concrete<Settings> = { host: 'a' };
console.log(editable.host, full.port); // -> b 80
// 3
type Getters<T> = { [K in keyof T as `get${Capitalize<K & string>}`]: () => T[K] };
interface Person { name: string; age: number }
const getters: Getters<Person> = { getName: () => 'Ada', getAge: () => 36 };
console.log(getters.getName(), getters.getAge()); // -> Ada 36
// 4
type Placement = `${'left' | 'right'}-${'top' | 'bottom'}`;
const placements: Placement[] = ['left-top', 'left-bottom', 'right-top', 'right-bottom'];
// @ts-expect-error  Type '"center-top"' is not assignable to type 'Placement'
const bad: Placement = 'center-top';
console.log(placements.length); // -> 4
// 5
type DeepReadonly<T> = T extends (infer U)[]
  ? ReadonlyArray<DeepReadonly<U>>
  : T extends object
    ? { readonly [K in keyof T]: DeepReadonly<T[K]> }
    : T;
interface Config { db: { host: string; ports: number[] } }
const config: DeepReadonly<Config> = { db: { host: 'localhost', ports: [1, 2] } };
// @ts-expect-error  Cannot assign to 'host' because it is a read-only property
const tryWrite = () => { config.db.host = 'other'; }; // never called
// @ts-expect-error  Property 'push' does not exist on type 'readonly number[]'
const tryPush = () => config.db.ports.push(3); // never called
console.log(config.db.host); // -> localhost
// 6
interface EventMap { click: { x: number; y: number }; key: { code: string } }
type Handlers<E> = { [K in keyof E & string as `on${Capitalize<K>}`]: (event: E[K]) => void };
const handlers: Handlers<EventMap> = {
  onClick: (e) => console.log(`clicked at ${e.x},${e.y}`),
  onKey: (e) => console.log(`pressed ${e.code}`),
};
handlers.onClick({ x: 1, y: 2 }); // -> clicked at 1,2
handlers.onKey({ code: 'Enter' }); // -> pressed Enter
```

---

### Day 43: Conditional types and infer

**Concept description**

A **conditional type** chooses a type by testing another: `T extends string ? 'text' : 'other'`. When `T` is a bare type parameter and you pass a **union**, the condition is applied to each member separately (it **distributes**), so `ToArray<string | number>` becomes `string[] | number[]`. The **`infer`** keyword declares a type variable inside the `extends` clause that TypeScript fills in: `T extends Promise<infer U> ? U : T` extracts what a promise holds, and this is how `ReturnType`, `Parameters` and `Awaited` are built. Conditional types can be recursive, which supports types like a deep `Flatten`. Because complex types are code, they need **tests**. A common technique is an `Equal<A, B>` helper and an `Expect<...>` that fails to compile when the types differ, so a refactor that silently changes a type is caught at compile time, much like a unit test.

**How we will learn it**

1. Write a first conditional type and an Equal-based type test.
2. Observe distribution over a union and switch it off.
3. Unwrap a promise and an array element with infer.
4. Extract the first argument of a function.
5. Filter an object's keys by value type.
6. Write a recursive flattening type.

**Practice questions**

1. (Easy) Write IsString<T> and test that IsString<'a'> is true and IsString<1> is false with type tests.
2. (Medium) Write ToArray<T> that distributes over a union, and a non-distributive version.
3. (Medium) Write Unwrap<T> for promises and ElementOf<T> for arrays using infer.
4. (Medium) Write FirstArg<F> for any function type, with unknown for functions that take no parameters.
5. (Hard) Write KeysOfType<T, V> returning the keys whose values are assignable to V.
6. (Hard) Write Flatten<T> that removes every level of array nesting from a type.

**Answers**

```ts
// type-test helpers: a wrong type makes the file fail to compile
type Equal<X, Y> = (<T>() => T extends X ? 1 : 2) extends (<T>() => T extends Y ? 1 : 2) ? true : false;
type Expect<T extends true> = T;
// 1
type IsString<T> = T extends string ? true : false;
type T1 = Expect<Equal<IsString<'a'>, true>>;
type T2 = Expect<Equal<IsString<1>, false>>;
// 2
type ToArray<T> = T extends unknown ? T[] : never; // distributes over a union
type ToArrayNoDist<T> = [T] extends [unknown] ? T[] : never; // wrapped in a tuple: does not distribute
type T3 = Expect<Equal<ToArray<string | number>, string[] | number[]>>;
type T4 = Expect<Equal<ToArrayNoDist<string | number>, (string | number)[]>>;
// 3
type Unwrap<T> = T extends Promise<infer U> ? U : T;
type ElementOf<T> = T extends readonly (infer E)[] ? E : never;
type T5 = Expect<Equal<Unwrap<Promise<number>>, number>>;
type T6 = Expect<Equal<ElementOf<string[]>, string>>;
// 4
type FirstArg<F> = F extends (first: infer A, ...rest: any[]) => unknown ? A : never;
type T7 = Expect<Equal<FirstArg<(name: string, age: number) => void>, string>>;
type T8 = Expect<Equal<FirstArg<() => void>, unknown>>; // nothing to infer from, so infer falls back to unknown
// 5
type KeysOfType<T, V> = { [K in keyof T]-?: T[K] extends V ? K : never }[keyof T];
interface Mixed { id: number; name: string; active: boolean; label: string }
type T9 = Expect<Equal<KeysOfType<Mixed, string>, 'name' | 'label'>>;
// 6
type Flatten<T> = T extends readonly (infer E)[] ? Flatten<E> : T;
type T10 = Expect<Equal<Flatten<number[][][]>, number>>;
type T11 = Expect<Equal<Flatten<(string | number[])[]>, string | number>>;
console.log('all type tests compiled'); // -> all type tests compiled
```

---

### Day 44: Type guards, assertion functions, satisfies and as const

**Concept description**

Four features help you tell the compiler more without lying to it. A **type predicate** function (`function isUser(x: unknown): x is User`) returns a boolean and, when true, narrows the argument in the calling code; the compiler trusts your body, so write it carefully. An **assertion function** (`function assertDefined<T>(x: T | undefined): asserts x is T`) throws when the check fails and narrows everything after the call. The **`satisfies`** operator checks that a value matches a type **without widening it**: `const palette = { red: [255, 0, 0] } satisfies Record<string, number[] | string>` keeps the exact literal shape (so `palette.red` is still a number array) while catching typos in the keys. **`as const`** freezes a literal to its narrowest read-only type, which is how you make a tuple (`[1, 'a'] as const`) or a fixed list from which to derive a union. Together they replace most uses of `as` assertions.

**How we will learn it**

1. Write a type predicate and use it to filter an array.
2. Write an assertion function and watch narrowing continue after it.
3. Compare satisfies with a plain annotation.
4. Use as const to derive a union from an array.
5. Write a guard for non-empty arrays.
6. Build a tiny validator from guards.

**Practice questions**

1. (Medium) Write isUser(x: unknown): x is User and use it to split a mixed array.
2. (Medium) Write assertDefined and show the value narrowed after the call.
3. (Medium) Define a theme with satisfies Record<string, string | number[]> and show that accessing the value keeps its precise type, unlike an annotation.
4. (Easy) From const sizes = ['s', 'm', 'l'] as const, derive the Size union and write a function using it.
5. (Medium) Write isNonEmpty<T>(list: T[]): list is [T, ...T[]] and use it to read list[0] without undefined.
6. (Hard) Write a guard builder isArrayOf<T>(guard) that returns a guard for arrays of T.

**Answers**

```ts
interface User { id: number; name: string }
// 1
function isUser(x: unknown): x is User {
  return typeof x === 'object' && x !== null
    && typeof (x as Record<string, unknown>).id === 'number'
    && typeof (x as Record<string, unknown>).name === 'string';
}
const mixed: unknown[] = [{ id: 1, name: 'Ada' }, 'text', { id: 'x' }, { id: 2, name: 'Bob' }];
const users: User[] = mixed.filter(isUser);
console.log(users.map((u) => u.name)); // -> [ 'Ada', 'Bob' ]
// 2
function assertDefined<T>(value: T | undefined | null, name: string): asserts value is T {
  if (value === undefined || value === null) throw new Error(`${name} must be defined`);
}
function shout(input: string | undefined): string {
  assertDefined(input, 'input');
  return input.toUpperCase(); // input is a plain string from here on
}
console.log(shout('ada')); // -> ADA
try { shout(undefined); } catch (e) { console.log((e as Error).message); } // -> input must be defined
// 3
const annotated: Record<string, string | number[]> = { red: [255, 0, 0], name: 'warm' };
const theme = { red: [255, 0, 0], name: 'warm' } satisfies Record<string, string | number[]>;
// @ts-expect-error  Property 'map' does not exist on type 'string | number[]' (the annotation widened the value)
annotated.red.map((n) => n * 2);
console.log(theme.red.map((n) => n * 2), theme.name.toUpperCase()); // -> [ 510, 0, 0 ] WARM
// 4
const sizes = ['s', 'm', 'l'] as const;
type Size = (typeof sizes)[number]; // 's' | 'm' | 'l'
const isSize = (x: string): x is Size => (sizes as readonly string[]).includes(x);
const label = (size: Size): string => ({ s: 'Small', m: 'Medium', l: 'Large' })[size];
console.log(isSize('m'), isSize('xl'), label('l')); // -> true false Large
// 5
function isNonEmpty<T>(list: T[]): list is [T, ...T[]] {
  return list.length > 0;
}
const scores = [3, 9, 4];
if (isNonEmpty(scores)) {
  const head: number = scores[0]; // number, not number | undefined
  console.log(head); // -> 3
}
// 6
type Guard<T> = (x: unknown) => x is T;
const isNumber: Guard<number> = (x): x is number => typeof x === 'number';
function isArrayOf<T>(guard: Guard<T>): Guard<T[]> {
  return (x): x is T[] => Array.isArray(x) && x.every(guard);
}
const isNumberList = isArrayOf(isNumber);
console.log(isNumberList([1, 2]), isNumberList([1, 'x']), isNumberList('nope')); // -> true false false
```

---

### Day 45: Modules, declaration files and tsconfig

**Concept description**

TypeScript files are modules when they contain a top-level `import` or `export`. Use **`import type { X }`** (or `export type`) for imports that exist only for typing; they are erased completely, which avoids accidental runtime imports and is required by some build tools (`verbatimModuleSyntax`). A **declaration file** (`.d.ts`) holds only types describing JavaScript that exists elsewhere. Libraries ship their own, or you install community types as `@types/package-name`. Inside a declaration you use `declare`: `declare function slugify(s: string): string`, `declare module 'untyped-lib' { ... }`, or `declare global { ... }` to extend global types such as `Array` (the file must also be a module, so add `export {}`). You can type plain JavaScript without converting it by adding `// @ts-check` and **JSDoc** comments (`/** @param {number} n */`), or by enabling `allowJs` and `checkJs`. Key `tsconfig.json` options: `strict`, `target`, `module` and `moduleResolution` (use `nodenext` for Node projects), `outDir`, `declaration`, `sourceMap`, `skipLibCheck`, `noUncheckedIndexedAccess` (makes array and index access include `undefined`) and `isolatedModules`.

**How we will learn it**

1. Use import type and export type and see that they leave no runtime trace.
2. Write a declaration for an untyped JavaScript function.
3. Extend a global type with declare global.
4. Type a plain JavaScript file with JSDoc.
5. Choose tsconfig options for an app and for a library.
6. See the effect of noUncheckedIndexedAccess.

**Practice questions**

1. (Medium) Show how export type and import type differ from regular exports, using a single file for the demonstration.
2. (Easy) Write a declaration for an existing untyped function slugify(text) and use it.
3. (Medium) Add a last() method to Array through declare global and implement it.
4. (Medium) Write a JavaScript function typed only with JSDoc, then explain how to check it.
5. (Medium) Write a tsconfig.json for a library that publishes types.
6. (Hard) Explain, with an example, what noUncheckedIndexedAccess changes.

**Answers**

```ts
// 1  a type-only export is erased; a value export survives into the JavaScript
export type Id = number;
export const makeId = (n: number): Id => n;
// in another file: import type { Id } from './ids';  (erased)  and  import { makeId } from './ids';  (kept)
console.log(makeId(5)); // -> 5
// 2  in slugify.d.ts next to slugify.js: the JavaScript is real, the declaration only describes it
declare function slugify(text: string, separator?: string): string;
const impl = (text: string, separator = '-'): string => text.toLowerCase().trim().replace(/\s+/g, separator);
(globalThis as unknown as { slugify: typeof slugify }).slugify = impl;
console.log(slugify('Hello Big World')); // -> hello-big-world
// 3
declare global {
  interface Array<T> {
    last(): T | undefined;
  }
}
Array.prototype.last = function <T>(this: T[]): T | undefined {
  return this[this.length - 1];
};
console.log([1, 2, 3].last(), ([] as number[]).last()); // -> 3 undefined
```

```js
// 4  file: sum.js  (run "npx tsc --noEmit --allowJs --checkJs sum.js" or add // @ts-check at the top)
// @ts-check
/**
 * @param {number[]} numbers
 * @param {number} [start=0]
 * @returns {number}
 */
function sum(numbers, start = 0) {
  return numbers.reduce((a, b) => a + b, start);
}
console.log(sum([1, 2, 3])); // -> 6
// sum('x') would now be reported by the editor and by tsc, even though this is plain JavaScript
```

```json
// 5  tsconfig.json for a library
{
  "compilerOptions": {
    "target": "es2022",
    "module": "nodenext",
    "moduleResolution": "nodenext",
    "strict": true,
    "declaration": true,
    "declarationMap": true,
    "sourceMap": true,
    "outDir": "dist",
    "rootDir": "src",
    "skipLibCheck": true,
    "noUncheckedIndexedAccess": true,
    "verbatimModuleSyntax": true
  },
  "include": ["src"]
}
```

```ts
// 6  with noUncheckedIndexedAccess on, items[0] is typed T | undefined (without it, plain T)
const items: string[] = [];
const firstItem = items[0]; // string without the flag, string | undefined with it
console.log(firstItem === undefined ? 'empty list is now visible to the compiler' : firstItem.toUpperCase());
// -> empty list is now visible to the compiler
```

---

### Day 46: Typing asynchronous code and validating data at runtime

**Concept description**

An `async` function returns `Promise<T>`, where `T` is the type of its `return` value; `Awaited<T>` unwraps any depth of promises. `Promise.all` accepts a **tuple** and returns a tuple of results, preserving each position's type. Async generators are typed `AsyncGenerator<Yield, Return, Next>`. The key limit to remember: TypeScript types are **erased**, so data from outside (an API, a file, `JSON.parse`) is `unknown` or `any` at runtime, and an annotation does not check it. The professional answer is **runtime validation**: check the data, and let the checker's return type be the type. Libraries such as Zod, Valibot and ArkType do this. You can build the idea yourself in a few lines with **validator functions** that either return a typed value or throw, and combine them into object validators whose type is inferred from the shape you describe. Prefer returning a `Result` for expected failures, so callers must handle both outcomes.

**How we will learn it**

1. Run several promises with Promise.all and read the tuple types.
2. Wrap a loader in a function that validates its unknown input.
3. Build small validators and combine them into an object validator with an inferred type.
4. Type an async generator.
5. Return a Result from an async operation instead of throwing.
6. Write a typed timeout wrapper.

**Practice questions**

1. (Easy) Use Promise.all on a Promise<number> and a Promise<string> and show the result is typed [number, string].
2. (Hard) Write validators string, number and object so that obj({ id: number, name: string }) returns a validator whose type is { id: number; name: string }.
3. (Medium) Write loadUser(fetcher: () => Promise<unknown>): Promise<User> that validates with your object validator.
4. (Medium) Write an async generator countdown(from) typed explicitly and read it with for await.
5. (Medium) Write attempt<T>(fn: () => Promise<T>): Promise<Result<T, Error>> that never throws.
6. (Medium) Write withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> and use it in an async function.

**Answers**

```ts
const delay = <T>(ms: number, value: T): Promise<T> => new Promise((resolve) => setTimeout(() => resolve(value), ms));
type Validator<T> = (input: unknown) => T;
const string: Validator<string> = (i) => {
  if (typeof i !== 'string') throw new TypeError('expected string');
  return i;
};
const number: Validator<number> = (i) => {
  if (typeof i !== 'number') throw new TypeError('expected number');
  return i;
};
function obj<S extends Record<string, Validator<unknown>>>(shape: S): Validator<{ [K in keyof S]: ReturnType<S[K]> }> {
  return (input) => {
    if (typeof input !== 'object' || input === null) throw new TypeError('expected object');
    const out: Record<string, unknown> = {};
    for (const key of Object.keys(shape)) {
      try { out[key] = shape[key]((input as Record<string, unknown>)[key]); }
      catch (e) { throw new TypeError(`${key}: ${(e as Error).message}`); }
    }
    return out as { [K in keyof S]: ReturnType<S[K]> };
  };
}
type Result<T, E> = { ok: true; value: T } | { ok: false; error: E };

async function main(): Promise<void> {
  // 1
  const pair = await Promise.all([delay(5, 42), delay(5, 'text')]);
  const [n, s]: [number, string] = pair;
  console.log(n, s); // -> 42 text
  // 2 and 3
  const userValidator = obj({ id: number, name: string });
  type User = ReturnType<typeof userValidator>; // { id: number; name: string }
  async function loadUser(fetcher: () => Promise<unknown>): Promise<User> {
    return userValidator(await fetcher());
  }
  console.log(await loadUser(async () => ({ id: 1, name: 'Ada', extra: true }))); // -> { id: 1, name: 'Ada' }
  await loadUser(async () => ({ id: '1', name: 'Ada' })).catch((e: Error) => console.log(e.message)); // -> id: expected number
  // 4
  async function* countdown(from: number): AsyncGenerator<number, void, undefined> {
    for (let i = from; i > 0; i--) { await delay(2, null); yield i; }
  }
  const seen: number[] = [];
  for await (const value of countdown(3)) seen.push(value);
  console.log(seen); // -> [ 3, 2, 1 ]
  // 5
  async function attempt<T>(fn: () => Promise<T>): Promise<Result<T, Error>> {
    try { return { ok: true, value: await fn() }; }
    catch (e) { return { ok: false, error: e instanceof Error ? e : new Error(String(e)) }; }
  }
  const good = await attempt(async () => 7);
  const bad = await attempt(async () => { throw new Error('nope'); });
  console.log(good.ok && good.value, !bad.ok && bad.error.message); // -> 7 nope
  // 6
  function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
    return Promise.race([promise, new Promise<never>((_, reject) => setTimeout(() => reject(new Error(`timeout after ${ms}ms`)), ms))]);
  }
  console.log(await withTimeout(delay(5, 'in time'), 50)); // -> in time
  await withTimeout(delay(100, 'late'), 10).catch((e: Error) => console.log(e.message)); // -> timeout after 10ms
}
main();
```

---
## Module 7: Professional practice and capstones

### Day 47: Testing with the Node.js test runner

**Concept description**

A **test** is code that runs your code and checks the result. Node.js has a built-in test runner (`node:test`) and assertion library (`node:assert/strict`), so you need no installation. A test file declares tests with `test('name', fn)` or `it('name', fn)` inside `describe('group', () => { ... })`, and runs with `node --test` (it finds files named `*.test.js` and similar). Use the **Arrange, Act, Assert** shape: set up inputs, call the code, check the outcome. `assert.equal` and `assert.deepEqual` in the strict module use strict comparison, `assert.throws` checks that code throws, and `assert.rejects` does the same for promises (remember to `await` it). **Table-driven tests** loop over a list of cases to cover many inputs cheaply. A **mock** replaces a dependency so you can check how it was called (`mock.fn()` records calls), and **fake timers** (`mock.timers`) let a test advance time instantly instead of waiting. `beforeEach` runs setup before every test so tests never depend on each other. Good tests are fast, independent and name the behaviour they protect. Add `--experimental-test-coverage` to see which lines your tests run.

**How we will learn it**

1. Write a first passing test for a pure function.
2. Cover many inputs with a table.
3. Test an error and a rejected promise.
4. Spy on a callback with mock.fn.
5. Test a debounce with fake timers.
6. Use beforeEach so tests start from a clean state.

**Practice questions**

1. (Easy) Write a test that checks sum(2, 3) is 5.
2. (Medium) Write a table-driven test for isPalindrome with at least four cases.
3. (Medium) Test that parseAge('abc') throws a RangeError and that an async loader rejects with a message.
4. (Medium) Use mock.fn to check that notify is called once with the right argument.
5. (Hard) Test debounce with fake timers, without any real waiting.
6. (Medium) Use beforeEach to give every test a fresh shopping cart.

**Answers**

```js
const { describe, it, beforeEach, mock } = require('node:test');
const assert = require('node:assert/strict');

const sum = (a, b) => a + b;
const isPalindrome = (s) => { const c = s.toLowerCase().replace(/[^a-z0-9]/g, ''); return c === [...c].reverse().join(''); };
function parseAge(text) {
  const n = Number(text);
  if (!Number.isInteger(n) || n < 0) throw new RangeError(`Invalid age: ${text}`);
  return n;
}
const loadUser = async (id) => { if (id <= 0) throw new Error('Unknown user'); return { id }; };
const debounce = (fn, wait) => { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), wait); }; };
class Cart {
  items = [];
  add(item) { this.items.push(item); return this; }
}

describe('math and strings', () => {
  // 1
  it('adds two numbers', () => {
    assert.equal(sum(2, 3), 5);
  });
  // 2
  for (const [input, expected] of [['level', true], ['A man, a plan, a canal: Panama', true], ['hello', false], ['', true]]) {
    it(`isPalindrome(${JSON.stringify(input)}) is ${expected}`, () => {
      assert.equal(isPalindrome(input), expected);
    });
  }
});

describe('errors', () => {
  // 3
  it('throws a RangeError for bad input', () => {
    assert.throws(() => parseAge('abc'), RangeError);
    assert.throws(() => parseAge('-1'), { name: 'RangeError', message: 'Invalid age: -1' });
  });
  it('rejects for an unknown user', async () => {
    await assert.rejects(loadUser(0), { message: 'Unknown user' });
    assert.deepEqual(await loadUser(1), { id: 1 });
  });
});

describe('mocks and timers', () => {
  // 4
  it('calls notify once with the message', () => {
    const notify = mock.fn();
    const sendWelcome = (user, send) => send(`Welcome, ${user}`);
    sendWelcome('Ada', notify);
    assert.equal(notify.mock.callCount(), 1);
    assert.deepEqual(notify.mock.calls[0].arguments, ['Welcome, Ada']);
  });
  // 5
  it('debounces with fake timers', () => {
    mock.timers.enable({ apis: ['setTimeout'] });
    const spy = mock.fn();
    const debounced = debounce(spy, 100);
    debounced('a'); debounced('b');
    mock.timers.tick(99);
    assert.equal(spy.mock.callCount(), 0);
    mock.timers.tick(1);
    assert.equal(spy.mock.callCount(), 1);
    assert.deepEqual(spy.mock.calls[0].arguments, ['b']);
    mock.timers.reset();
  });
});

describe('cart', () => {
  // 6
  let cart;
  beforeEach(() => { cart = new Cart(); });
  it('starts empty', () => assert.equal(cart.items.length, 0));
  it('adds an item', () => assert.equal(cart.add('pen').items.length, 1));
  it('is not polluted by the previous test', () => assert.equal(cart.items.length, 0));
});
```

---

### Day 48: Debugging, performance and memory

**Concept description**

**Debugging** is a method before it is a tool: reproduce the bug, shrink it to the smallest failing case, form a hypothesis, test it, then fix and add a test. Tools: read the **stack trace** from the top (the first line names the error, the next lines show the call path, with file and line numbers); `console.log` and `console.table` for quick looks; the `debugger` statement plus `node --inspect-brk file.js` and Chrome DevTools or your editor for breakpoints and stepping; and `--enable-source-maps` so traces point at your TypeScript lines. **Performance** starts with measuring: `console.time`, `performance.now()`, and the CPU profiler (`node --cpu-prof`) to find the real hot spot before changing anything. Choosing the right data structure is usually the biggest win: `array.includes` scans the whole array (linear time), while `Set.has` and `Map.get` take roughly constant time. Nested loops over the same data are quadratic and slow down sharply as data grows. **Memory leaks** in JavaScript are usually **references you forgot to release**: an ever-growing cache or array, event listeners never removed, timers never cleared, or closures capturing large objects. Bound your caches, remove listeners, clear timers, and use `WeakMap` or `WeakRef` for metadata that should not keep objects alive. `process.memoryUsage()` shows heap size, and Node warns when an emitter has more than 10 listeners for one event.

**How we will learn it**

1. Time two approaches to the same lookup problem.
2. Find duplicates in quadratic and linear time and compare.
3. Grow and then bound a cache.
4. Count and remove event listeners.
5. Read a stack trace programmatically.
6. Write your own debugging checklist.

**Practice questions**

1. (Medium) Measure array.includes against Set.has for 2000 lookups in a 20000-item collection.
2. (Medium) Write hasDuplicate in O(n squared) and in O(n) and check they agree on the same inputs.
3. (Medium) Show a cache that grows without limit, then bound it to 100 entries.
4. (Medium) Show a listener leak through listenerCount and fix it by removing the listener.
5. (Easy) Show that an error's stack names the function where it was created.
6. (Easy) Write the six steps of your debugging routine.

**Answers**

```js
const { performance } = require('node:perf_hooks');
const { EventEmitter } = require('node:events');
// 1
const big = Array.from({ length: 20000 }, (_, i) => i);
const bigSet = new Set(big);
const probes = Array.from({ length: 2000 }, (_, i) => i * 10 + 19999);
let t0 = performance.now();
let found = 0;
for (const p of probes) if (big.includes(p)) found++;
const arrayMs = performance.now() - t0;
t0 = performance.now();
let found2 = 0;
for (const p of probes) if (bigSet.has(p)) found2++;
const setMs = performance.now() - t0;
console.log(found === found2, setMs < arrayMs); // -> true true  (same answer, far less time)
// 2
const hasDuplicateSlow = (a) => a.some((x, i) => a.indexOf(x) !== i);
const hasDuplicateFast = (a) => new Set(a).size !== a.length;
for (const sample of [[1, 2, 3], [1, 2, 1], []]) console.log(hasDuplicateSlow(sample) === hasDuplicateFast(sample)); // -> true true true
// 3
const unbounded = new Map();
for (let i = 0; i < 1000; i++) unbounded.set(`key${i}`, i);
const bounded = new Map();
function setBounded(key, value, max = 100) {
  bounded.delete(key);
  bounded.set(key, value);
  if (bounded.size > max) bounded.delete(bounded.keys().next().value); // evict the oldest
}
for (let i = 0; i < 1000; i++) setBounded(`key${i}`, i);
console.log(unbounded.size, bounded.size); // -> 1000 100
// 4
const bus = new EventEmitter();
function subscribeLeaky() { bus.on('tick', () => {}); }
for (let i = 0; i < 5; i++) subscribeLeaky();
console.log(bus.listenerCount('tick')); // -> 5 (and it grows forever if nothing removes them)
bus.removeAllListeners('tick');
const handler = () => {};
bus.on('tick', handler);
bus.off('tick', handler);
console.log(bus.listenerCount('tick')); // -> 0
// 5
function whereAmI() { return new Error('probe'); }
const trace = whereAmI().stack.split('\n');
console.log(trace[0], trace[1].includes('whereAmI')); // -> Error: probe true
// 6  1 reproduce  2 shrink to the smallest failing case  3 form one hypothesis  4 test it with a log or breakpoint
//    5 fix the cause, not the symptom  6 add a test that fails without the fix
```

---

### Day 49: Design patterns in JavaScript and TypeScript

**Concept description**

A **pattern** is a named, reusable solution to a common design problem. In JavaScript and TypeScript, closures and first-class functions make many classic patterns small. **Factory**: a function that builds objects of the right kind (often returning a discriminated union). **Strategy**: swap an algorithm by passing a function or looking one up in an object, instead of a long if/else chain. **Observer**: objects subscribe to events from a subject (the typed emitter you build in Day 51). **Dependency injection**: pass dependencies (a clock, a logger, an HTTP client) **in** rather than creating them inside, so tests can supply fakes. **Middleware pipeline**: a list of functions, each receiving the input and a `next` function, as used by Express and Koa. **Builder**: construct a complex object step by step through chained calls. Patterns are tools, not goals: use one when it removes duplication or makes testing easier, and prefer a plain function when that is enough.

**How we will learn it**

1. Build a factory that returns a discriminated union.
2. Replace an if/else chain with a strategy map.
3. Write a typed observer.
4. Inject a clock to make time testable.
5. Write an asynchronous middleware pipeline.
6. Write a fluent builder.

**Practice questions**

1. (Medium) Write createNotification(kind) that returns an email, sms or push object, each with its own fields.
2. (Medium) Write price(strategy, amount) using a Record of strategy functions typed by a literal union.
3. (Medium) Write a minimal typed Subject<T> with subscribe returning an unsubscribe function.
4. (Medium) Write a TokenService that receives a clock so that expiry can be tested without waiting.
5. (Hard) Write compose(middlewares) so each middleware gets (context, next) and can run code before and after next().
6. (Medium) Write a QueryBuilder with from, where, orderBy and build, returning this for chaining.

**Answers**

```ts
// 1
type Notification =
  | { kind: 'email'; to: string; subject: string }
  | { kind: 'sms'; phone: string }
  | { kind: 'push'; deviceId: string };
function createNotification(kind: Notification['kind']): Notification {
  switch (kind) {
    case 'email': return { kind, to: 'a@x.dev', subject: 'Hello' };
    case 'sms': return { kind, phone: '+10000000' };
    case 'push': return { kind, deviceId: 'dev-1' };
  }
}
console.log(createNotification('sms')); // -> { kind: 'sms', phone: '+10000000' }
// 2
type Strategy = 'regular' | 'member' | 'clearance';
const pricing: Record<Strategy, (amount: number) => number> = {
  regular: (a) => a,
  member: (a) => a * 0.9,
  clearance: (a) => a * 0.5,
};
const price = (strategy: Strategy, amount: number): number => pricing[strategy](amount);
console.log(price('member', 200), price('clearance', 200)); // -> 180 100
// 3
class Subject<T> {
  private observers = new Set<(value: T) => void>();
  subscribe(observer: (value: T) => void): () => void {
    this.observers.add(observer);
    return () => { this.observers.delete(observer); };
  }
  notify(value: T): void { for (const o of [...this.observers]) o(value); }
}
const temperature = new Subject<number>();
const readings: number[] = [];
const stop = temperature.subscribe((t) => readings.push(t));
temperature.notify(20); stop(); temperature.notify(25);
console.log(readings); // -> [ 20 ]
// 4
type Clock = () => number;
class TokenService {
  constructor(private now: Clock, private ttlMs: number) {}
  issue(): { value: string; expiresAt: number } { return { value: 'tok', expiresAt: this.now() + this.ttlMs }; }
  isValid(token: { expiresAt: number }): boolean { return this.now() < token.expiresAt; }
}
let fakeTime = 1000;
const service = new TokenService(() => fakeTime, 500);
const token = service.issue();
console.log(service.isValid(token)); // -> true
fakeTime += 600;
console.log(service.isValid(token)); // -> false  (no real waiting needed)
// 5
type Next = () => Promise<void>;
type Middleware<C> = (context: C, next: Next) => Promise<void>;
function compose<C>(middlewares: Middleware<C>[]): (context: C) => Promise<void> {
  return (context) => {
    const dispatch = (i: number): Promise<void> => {
      const mw = middlewares[i];
      return mw ? mw(context, () => dispatch(i + 1)) : Promise.resolve();
    };
    return dispatch(0);
  };
}
const trail: string[] = [];
const app = compose<{ user?: string }>([
  async (ctx, next) => { trail.push('log:before'); await next(); trail.push('log:after'); },
  async (ctx, next) => { ctx.user = 'ada'; trail.push('auth'); await next(); },
  async (ctx) => { trail.push(`handler:${ctx.user}`); },
]);
app({}).then(() => console.log(trail)); // -> [ 'log:before', 'auth', 'handler:ada', 'log:after' ]
// 6
class QueryBuilder {
  private table = '';
  private conditions: string[] = [];
  private order = '';
  from(table: string): this { this.table = table; return this; }
  where(condition: string): this { this.conditions.push(condition); return this; }
  orderBy(column: string): this { this.order = column; return this; }
  build(): string {
    const where = this.conditions.length ? ` WHERE ${this.conditions.join(' AND ')}` : '';
    return `SELECT * FROM ${this.table}${where}${this.order ? ` ORDER BY ${this.order}` : ''}`;
  }
}
console.log(new QueryBuilder().from('users').where('age > 18').where('active = 1').orderBy('name').build());
// -> SELECT * FROM users WHERE age > 18 AND active = 1 ORDER BY name
```

---

### Day 50: Tooling, npm and running TypeScript

**Concept description**

**npm** installs and runs packages. `package.json` describes the project: `name`, `version`, `type` (`"module"` for ES modules), `scripts` (run with `npm run name`; `test`, `start` and `build` are conventional), `dependencies` (needed at runtime), `devDependencies` (only for development, such as TypeScript and test tools) and `engines` (supported Node versions). Version ranges use **semver** (major.minor.patch): `^1.2.3` accepts any 1.x.y at or above 1.2.3 (no breaking changes expected), `~1.2.3` accepts 1.2.x, and a bare `1.2.3` is exact. The **lockfile** (`package-lock.json`) records the exact versions installed so every machine and the build server get the same tree; commit it, and use `npm ci` in automation for a clean, exact install. Run `npm audit` for known vulnerabilities and keep dependencies few and maintained. **Linters** (ESLint) find suspicious code and **formatters** (Prettier) end style arguments. Modern Node.js (22.18 and newer) can **run TypeScript files directly** by stripping the types (`node file.ts`), which works only for syntax that is pure types: enums, namespaces and parameter properties need a real compiler. For production builds use `tsc` or a fast bundler such as esbuild or Vite, and `tsx` for running TypeScript with full features during development.

**How we will learn it**

1. Write a sensible package.json with scripts.
2. Implement a small caret-range check to understand semver.
3. Run a TypeScript file directly with Node and learn its limits.
4. List the commands for installing, auditing and cleaning.
5. Lay out a project folder.

**Practice questions**

1. (Easy) Write a package.json for an ES module project with start, build, test and typecheck scripts and TypeScript as a dev dependency.
2. (Medium) Write satisfiesCaret(version, range) for ranges like ^1.2.3, which should accept 1.x.y at or above the base.
3. (Medium) Show that Node can run a .ts file with only type annotations, and explain why an enum fails.
4. (Easy) List the npm commands to install everything exactly from the lockfile, add a dev dependency, and check for vulnerabilities.
5. (Easy) Sketch a project layout for a small TypeScript service.

**Answers**

```json
{
  "name": "inventory-service",
  "version": "1.0.0",
  "type": "module",
  "engines": { "node": ">=22" },
  "scripts": {
    "start": "node dist/index.js",
    "build": "tsc",
    "typecheck": "tsc --noEmit",
    "test": "node --test"
  },
  "devDependencies": {
    "typescript": "^5.0.0"
  }
}
```

```js
// 2
function parse(v) { return v.replace(/^[\^~]/, '').split('.').map(Number); }
function satisfiesCaret(version, range) {
  const [vMajor, vMinor, vPatch] = parse(version);
  const [rMajor, rMinor, rPatch] = parse(range);
  if (vMajor !== rMajor) return false;
  if (vMinor !== rMinor) return vMinor > rMinor;
  return vPatch >= rPatch;
}
console.log(satisfiesCaret('1.4.0', '^1.2.3'), satisfiesCaret('1.2.2', '^1.2.3'), satisfiesCaret('2.0.0', '^1.2.3')); // -> true false false
// 3  save this as hello.ts and run:  node hello.ts   (Node 22.18 or newer)
//    interface P { n: number }
//    const double = (p: P): number => p.n * 2;
//    console.log(double({ n: 21 }));              // -> 42  (types are simply removed)
//    enum Color { Red }                           // fails: enums generate code, which stripping cannot invent
//    Use `as const` objects and union types instead, or compile with tsc / run with tsx.
// 4  npm ci                       (exact install from package-lock.json, for CI)
//    npm install --save-dev vitest
//    npm audit
// 5  inventory-service/
//      package.json  package-lock.json  tsconfig.json  eslint.config.js
//      src/index.ts  src/inventory.ts  src/inventory.test.ts
//      dist/            (build output, not committed)
//      .gitignore       (node_modules, dist)
```

---

### Day 51: Capstone A, a typed event emitter

**Concept description**

You build a small library used in real programs: an event emitter whose event names and payload types are checked by the compiler. A call such as `emitter.emit('login', { userId: 1 })` must compile only if `'login'` exists and its payload matches, and `emitter.on('login', e => e.userId)` must give `e` the right type. This project combines generics, mapped keys, closures, Sets, error handling and promises. The reference solution is below, but write your own first and use the solution only to compare. In a real project you would put the checks in a `*.test.ts` file and run them with a test runner (Day 47) after installing the Node type definitions with `npm install --save-dev @types/node`.

**How we will learn it**

1. Define the class with an event map as its type parameter.
2. Implement on, off and emit so payload types flow through.
3. Return an unsubscribe function from on.
4. Add once and listenerCount.
5. Isolate listener failures: a throwing listener must not stop the others.
6. Add waitFor(event) returning a promise, with an optional timeout.
7. Write checks proving the behaviour, and compile-time checks proving wrong use is rejected.

**Practice questions**

1. (Medium) Implement on, off, emit and an unsubscribe function, with event names and payloads checked at compile time.
2. (Medium) Add once and listenerCount.
3. (Hard) Make emit call every listener even if some throw, then throw an AggregateError at the end if any failed.
4. (Hard) Add waitFor(event, timeoutMs?) returning Promise of the payload, rejecting on timeout.
5. (Medium) Write runtime checks (a tiny test helper) for each behaviour, plus compile-time checks with @ts-expect-error.

**Answers**

```ts
type EventMap = Record<string, unknown>;
type Listener<P> = (payload: P) => void;

class TypedEmitter<Events extends EventMap> {
  private listeners = new Map<keyof Events, Set<Listener<any>>>();

  on<K extends keyof Events>(event: K, listener: Listener<Events[K]>): () => void {
    const set = this.listeners.get(event) ?? new Set();
    set.add(listener);
    this.listeners.set(event, set);
    return () => this.off(event, listener);
  }

  once<K extends keyof Events>(event: K, listener: Listener<Events[K]>): () => void {
    const unsubscribe = this.on(event, (payload) => {
      unsubscribe();
      listener(payload);
    });
    return unsubscribe;
  }

  off<K extends keyof Events>(event: K, listener: Listener<Events[K]>): void {
    this.listeners.get(event)?.delete(listener);
  }

  listenerCount<K extends keyof Events>(event: K): number {
    return this.listeners.get(event)?.size ?? 0;
  }

  emit<K extends keyof Events>(event: K, payload: Events[K]): number {
    const set = this.listeners.get(event);
    if (!set) return 0;
    const errors: unknown[] = [];
    const snapshot = [...set]; // listeners added or removed during emit do not affect this round
    for (const listener of snapshot) {
      try { listener(payload); } catch (e) { errors.push(e); }
    }
    if (errors.length > 0) throw new AggregateError(errors, `${errors.length} listener(s) failed for "${String(event)}"`);
    return snapshot.length;
  }

  waitFor<K extends keyof Events>(event: K, timeoutMs?: number): Promise<Events[K]> {
    return new Promise((resolve, reject) => {
      let timer: ReturnType<typeof setTimeout> | undefined;
      const unsubscribe = this.once(event, (payload) => {
        if (timer) clearTimeout(timer);
        resolve(payload);
      });
      if (timeoutMs !== undefined) {
        timer = setTimeout(() => {
          unsubscribe();
          reject(new Error(`Timed out waiting for "${String(event)}" after ${timeoutMs}ms`));
        }, timeoutMs);
      }
    });
  }
}

// ---- checks (a real project would use node:test here) ----
let passed = 0;
function check(name: string, condition: boolean): void {
  if (!condition) throw new Error(`FAILED: ${name}`);
  passed++;
}
type AppEvents = { login: { userId: number }; logout: undefined; error: Error };
async function main(): Promise<void> {
  const app = new TypedEmitter<AppEvents>();

  const received: number[] = [];
  const off = app.on('login', (e) => received.push(e.userId)); // e is { userId: number }
  app.emit('login', { userId: 1 });
  off();
  app.emit('login', { userId: 2 });
  check('on and unsubscribe', received.length === 1 && received[0] === 1);

  let onceCalls = 0;
  app.once('logout', () => onceCalls++);
  app.emit('logout', undefined); app.emit('logout', undefined);
  check('once runs one time', onceCalls === 1 && app.listenerCount('logout') === 0);

  const order: string[] = [];
  app.on('error', () => { throw new Error('listener one failed'); });
  app.on('error', () => order.push('second listener still ran'));
  let aggregate: AggregateError | undefined;
  try { app.emit('error', new Error('x')); } catch (e) { aggregate = e as AggregateError; }
  check('isolated failures', order.length === 1 && aggregate?.errors.length === 1);

  setTimeout(() => app.emit('login', { userId: 9 }), 5);
  check('waitFor resolves', (await app.waitFor('login', 100)).userId === 9);
  let timedOut = false;
  await app.waitFor('logout', 10).catch(() => { timedOut = true; });
  check('waitFor times out', timedOut && app.listenerCount('logout') === 0);

  // @ts-expect-error  Argument of type '"signup"' is not assignable to parameter of type 'keyof AppEvents'
  app.on('signup', () => {});
  // @ts-expect-error  Type 'string' is not assignable to type 'number'
  const wrong: Parameters<Parameters<typeof app.on<'login'>>[1]>[0] = { userId: 'one' };
  console.log(`${passed} checks passed`); // -> 5 checks passed
}
main();
```

---

### Day 52: Capstone B, a resilient asynchronous job runner

**Concept description**

The final project combines the whole course into one realistic tool: run a list of asynchronous jobs with a **concurrency limit**, a **timeout** per attempt, **retries with backoff**, **cancellation** through an `AbortSignal`, **progress events** and **typed results** that say exactly what happened to every job. It uses closures, promises and async/await, `AbortController`, generics, discriminated unions, a small typed emitter in the style of Day 51 and defensive error handling. Write the runner yourself against the requirements before reading the reference solution. The solution runs a scripted scenario and checks the outcomes, so you can reuse the same scenario against your own version.

**How we will learn it**

1. Define the result type as a discriminated union: ok, failed or cancelled.
2. Run jobs through a worker pool with a limit.
3. Give each attempt a timeout through an abort signal.
4. Retry failed attempts with exponential backoff and report each retry as an event.
5. Stop starting new jobs when the caller cancels.
6. Return results in the original job order.
7. Check peak concurrency, retries, timeouts and cancellation with a scripted scenario.

**Practice questions**

1. (Medium) Define Job<T> (an id and a task receiving an AbortSignal) and JobResult<T> as a discriminated union.
2. (Hard) Implement run(jobs, options, signal?) with a worker pool honouring options.concurrency.
3. (Hard) Add per-attempt timeouts and retries with backoff, with an event for every retry.
4. (Medium) Make cancellation stop unstarted jobs and report them as cancelled.
5. (Hard) Check the behaviour with a scenario: a fast job, a flaky job that succeeds on attempt 3, a job that always fails, a job that exceeds its timeout, and a cancellation test.

**Answers**

```ts
type Listener<P> = (payload: P) => void;
class MiniEmitter<Events extends Record<string, unknown>> {
  private listeners: { [K in keyof Events]?: Listener<Events[K]>[] } = {};
  on<K extends keyof Events>(event: K, listener: Listener<Events[K]>): void {
    (this.listeners[event] ??= []).push(listener);
  }
  emit<K extends keyof Events>(event: K, payload: Events[K]): void {
    for (const listener of this.listeners[event] ?? []) listener(payload);
  }
}

interface Job<T> { id: string; task: (signal: AbortSignal) => Promise<T> }
type JobResult<T> =
  | { status: 'ok'; value: T; attempts: number }
  | { status: 'failed'; error: Error; attempts: number }
  | { status: 'cancelled' };
interface RunOptions { concurrency: number; retries: number; timeoutMs: number; backoffMs: number }
type RunnerEvents = {
  start: { id: string; attempt: number };
  retry: { id: string; attempt: number; error: string };
  done: { id: string; status: JobResult<unknown>['status'] };
};

const sleep = (ms: number, signal?: AbortSignal): Promise<void> =>
  new Promise((resolve, reject) => {
    if (signal?.aborted) return reject(signal.reason);
    const timer = setTimeout(resolve, ms);
    signal?.addEventListener('abort', () => { clearTimeout(timer); reject(signal.reason); }, { once: true });
  });

class JobRunner<T> extends MiniEmitter<RunnerEvents> {
  constructor(private options: RunOptions) { super(); }

  async run(jobs: Job<T>[], cancel?: AbortSignal): Promise<JobResult<T>[]> {
    const results: JobResult<T>[] = new Array(jobs.length);
    let next = 0;
    let running = 0;
    let peak = 0;
    const worker = async (): Promise<void> => {
      while (next < jobs.length) {
        const index = next++;
        const job = jobs[index];
        if (cancel?.aborted) { results[index] = { status: 'cancelled' }; this.emit('done', { id: job.id, status: 'cancelled' }); continue; }
        running++; peak = Math.max(peak, running);
        results[index] = await this.runOne(job, cancel);
        running--;
        this.emit('done', { id: job.id, status: results[index].status });
      }
    };
    await Promise.all(Array.from({ length: Math.min(this.options.concurrency, jobs.length) }, worker));
    this.peakConcurrency = peak;
    return results;
  }
  peakConcurrency = 0;

  private async runOne(job: Job<T>, cancel?: AbortSignal): Promise<JobResult<T>> {
    const { retries, timeoutMs, backoffMs } = this.options;
    let lastError = new Error('unknown');
    for (let attempt = 1; attempt <= retries + 1; attempt++) {
      if (cancel?.aborted) return { status: 'cancelled' };
      this.emit('start', { id: job.id, attempt });
      const signal = cancel ? AbortSignal.any([cancel, AbortSignal.timeout(timeoutMs)]) : AbortSignal.timeout(timeoutMs);
      try {
        const value = await job.task(signal);
        return { status: 'ok', value, attempts: attempt };
      } catch (e) {
        if (cancel?.aborted) return { status: 'cancelled' };
        lastError = e instanceof Error ? e : new Error(String(e));
        if (attempt <= retries) {
          this.emit('retry', { id: job.id, attempt, error: lastError.name === 'TimeoutError' ? 'timeout' : lastError.message });
          await sleep(backoffMs * 2 ** (attempt - 1), cancel).catch(() => undefined);
        } else {
          return { status: 'failed', error: lastError, attempts: attempt };
        }
      }
    }
    return { status: 'failed', error: lastError, attempts: retries + 1 };
  }
}

// ---- scripted scenario ----
function check(name: string, condition: boolean): void {
  if (!condition) throw new Error(`FAILED: ${name}`);
  console.log(`ok: ${name}`);
}
async function main(): Promise<void> {
  let flakyCalls = 0;
  const jobs: Job<string>[] = [
    { id: 'fast', task: async (s) => { await sleep(5, s); return 'fast done'; } },
    { id: 'flaky', task: async (s) => { await sleep(5, s); if (++flakyCalls < 3) throw new Error('flaky failure'); return 'flaky done'; } },
    { id: 'broken', task: async () => { throw new Error('always fails'); } },
    { id: 'slow', task: async (s) => { await sleep(500, s); return 'too slow'; } },
    { id: 'last', task: async (s) => { await sleep(5, s); return 'last done'; } },
  ];
  const runner = new JobRunner<string>({ concurrency: 2, retries: 2, timeoutMs: 40, backoffMs: 5 });
  const retries: string[] = [];
  runner.on('retry', (e) => retries.push(`${e.id}#${e.attempt}:${e.error}`));
  const results = await runner.run(jobs);

  check('results keep job order', results.length === 5);
  check('fast job succeeds first try', results[0].status === 'ok' && results[0].attempts === 1);
  check('flaky job succeeds on attempt 3', results[1].status === 'ok' && results[1].attempts === 3);
  const broken = results[2];
  check('broken job fails after 3 attempts', broken.status === 'failed' && broken.attempts === 3 && broken.error.message === 'always fails');
  const slow = results[3];
  check('slow job fails by timeout', slow.status === 'failed' && slow.error.name === 'TimeoutError');
  check('retries were reported', retries.includes('flaky#1:flaky failure') && retries.some((r) => r.startsWith('slow#1:timeout')));
  check('concurrency never exceeded 2', runner.peakConcurrency === 2);

  const controller = new AbortController();
  const cancelRunner = new JobRunner<string>({ concurrency: 1, retries: 0, timeoutMs: 1000, backoffMs: 1 });
  const cancelJobs: Job<string>[] = [
    { id: 'a', task: async (s) => { await sleep(20, s); controller.abort(); return 'a done'; } },
    { id: 'b', task: async () => 'b should never start' },
  ];
  const cancelled = await cancelRunner.run(cancelJobs, controller.signal);
  check('cancellation stops unstarted jobs', cancelled[0].status === 'ok' && cancelled[1].status === 'cancelled');
  console.log('capstone B passed'); // -> capstone B passed
}
main();
```

---

## Appendix A: Practice method, interview explanations and free resources

**The daily loop**

1. **Predict**: before you run any line, write down the output you expect. A wrong prediction is the most valuable learning event of the day.
2. **Type**: write the code yourself, never paste.
3. **Break it**: change one thing on purpose (a type, a missing await, an undefined value) and read the error carefully. Learn the common error messages by name.
4. **Explain**: say the concept aloud in two sentences as if to a colleague. If you cannot, re-read the day.
5. **Revisit**: on the next day, redo the hardest question from the previous day without looking.

**Weekly rhythm**: spend one day a week rebuilding something small from memory (a debounce, a typed Result, an LRU cache). Keep a short bug journal: the symptom, the cause, the fix, and the rule you learned.

**Interview-style explanations** (practise saying each in under 30 seconds)

| Question | Short model answer |
| --- | --- |
| var, let and const | var is function scoped and hoisted as undefined. let and const are block scoped and sit in the temporal dead zone until declared. const prevents reassignment, not mutation. |
| == versus === | == converts types before comparing, which gives surprises such as '1' == 1. === compares without conversion, so use it by default. |
| What is a closure? | A function together with the variables of the scope where it was created. It lets code keep private state and build factories. |
| How is this decided? | By how the function is called: new, call/apply/bind, a method call on an object, or otherwise undefined in strict mode. Arrow functions take this from the surrounding code. |
| Prototypal inheritance | Objects delegate property lookups to their prototype chain. Classes are syntax over that mechanism. |
| Explain the event loop | One thread runs the call stack. Finished async work queues callbacks. Microtasks (promises) run after the current code and before the next macrotask (timers). Long synchronous code blocks everything. |
| Promise.all versus allSettled | all fails fast on the first rejection. allSettled waits for everything and reports each outcome. |
| Why does forEach(async) misbehave? | forEach ignores returned promises, so it does not wait. Use for...of with await, or Promise.all with map. |
| ESM versus CommonJS | ESM uses import and export, is statically analysable, supports top-level await and live bindings. CommonJS uses require and module.exports and loads synchronously. |
| type versus interface | Both describe object shapes. Interfaces can be merged and extended; type aliases can also name unions, tuples and mapped types. Pick one convention and stay consistent. |
| any versus unknown | any switches checking off. unknown must be narrowed before use, so it is the safe choice for data you do not control. |
| What does type erasure mean? | Types exist only at compile time and are removed from the JavaScript. Data from outside must be validated at runtime. |
| Structural typing | A value fits a type if it has the required shape, whatever it is called. |
| Discriminated unions | A union whose members share a literal property, so a switch narrows each case, and a never check makes the compiler flag a missing case. |
| What is a generic for? | It keeps the relationship between input and output types (for example a list of T returns a T) instead of widening to any. |

**Free resources by topic** (all have free versions; verify current availability)

| Topic | Resources |
| --- | --- |
| JavaScript language (Days 1 to 24) | MDN Web Docs JavaScript Guide and Reference; javascript.info; Eloquent JavaScript (free online book); Exercism JavaScript track; freeCodeCamp JavaScript curriculum |
| Asynchronous JavaScript and Node.js (Days 25 to 31) | MDN guide to asynchronous JavaScript; Node.js official documentation and learn section (nodejs.org); javascript.info promises and async chapters |
| TypeScript (Days 32 to 46) | The TypeScript Handbook and TSConfig reference (typescriptlang.org); the TypeScript Playground; Total TypeScript free tutorials and tips; the type-challenges repository on GitHub; Exercism TypeScript track |
| Testing and tooling (Days 47 to 50) | Node.js documentation for the test runner and assert modules; Vitest documentation; npm documentation on package.json and semver; ESLint and Prettier documentation |
| Practice problems | Exercism, Codewars (JavaScript and TypeScript kata), LeetCode free problems solved in JavaScript or TypeScript |

**Where to go next**

1. **The browser**: the DOM, events, forms, fetch in the browser, local storage and the Web APIs. Everything in this guide applies there.
2. **A UI framework**: React is the most common starting point, and it assumes the TypeScript skills from Module 5 and 6.
3. **Backend**: build an HTTP API with Fastify or Express, add validation (Zod or Valibot) and a database. The SQL guide pairs well here.
4. **End-to-end testing**: Playwright and Cypress drive real browsers and are written in TypeScript. Your Day 47 testing and Day 27 to 28 async skills transfer directly.
5. **Deepening**: read the TypeScript release notes, study a mature open-source codebase, and contribute a small fix.

---

## Where you stand now

If you completed the course, you can read and write modern JavaScript, reason about scope, `this` and the event loop, and write correct asynchronous code with promises, async and await, timeouts, retries and cancellation. You can model data with TypeScript's type system, including generics, discriminated unions, mapped and conditional types, and you know where types stop and runtime validation must begin. You can test code with the built-in runner, find performance and memory problems, structure code with proven patterns, and manage a project with npm and a TypeScript build. Two capstone projects prove it. Re-do one checkpoint (Days 8, 16, 31, 41) every two weeks to keep the skills sharp.
