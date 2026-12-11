# Functions

A function is a self-contained block of code that performs a specific task. Functions act as reusable modules, allowing code to be written once and invoked multiple times.

## Types of Functions

### Named Functions

A named function has a specific name and can be reused multiple times.

```js
function functionName(parameter) {
    return parameter;
}
```

### Anonymous Functions

An anonymous function does not have a name. It can be assigned to a variable or passed directly to another function.

```js
const variable = function (parameter) {
    return parameter;
};
```

### Arrow Functions

An arrow function is a short, anonymous function. It can be useful for simple operations that are needed only once.

An arrow function has three parts:

- Parameters: Values passed to the function.
- Arrow notation (`=>`): Separates the parameters from the function body.
- Statements: The instructions executed by the function.

```js
const variable = (parameter) => {
    return parameter;
};
```

## Callback Functions

A callback function is passed as an argument to another function and is invoked during or after that function's operation.

```js
function greet(name, callback) {
    console.log("Hello, " + name);
    callback();
}

function sayBye() {
    console.log("Goodbye!");
}

greet("John", sayBye);
```

## Function Overloading

JavaScript does not support TypeScript-style function overload signatures. A single function can handle different argument types using runtime checks.

```js
function combine(input1, input2) {
    if (typeof input1 === "number" && typeof input2 === "number") {
        return input1 + input2;
    }

    return String(input1) + String(input2);
}
```
