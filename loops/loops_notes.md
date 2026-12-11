Loops executing a block of code multiple times based on a condition
- For Loop
    - for (initialization; condition; increment/decrement) { // Code to execute }
- While
    - while (condition) { // Code to execute }
- Do-While
    - do { // Code to execute } while (condition);

| Loop Method | Syntax | When to Use |
|---|---|---|
| **For loop** | `for (let i = 0; i < num; i++)` | When iterating based on a condition and you need to skip, break, or modify iteration. |
| **For...of** | `for (const fruit of newFruits)` | When iterating over arrays, strings, maps, and sets. |
| **For...in** | `for (let key in user)` | When iterating over object keys. |
| **ForEach** | `fruits.forEach((fruit, index) => {})` | For functional-style iteration when you don't need `break` or `continue`. |
| **For await...of** | `for await (const item of asyncIterable)` | When working with Promises, asynchronous iterables, and streaming data such as APIs and file reading. |


