
**Declaration, initialization, and assignment**
| Concept | Meaning | Example |
|---|---|---|
| Declaration | Creating a variable without necessarily giving it a value. | `let age;` |
| Initialization | Giving a variable its first value. | `let age = 25;` |
| Assignment | Giving or updating a value in an already declared variable. | `age = 30;` |
| Re-assignment | Changing the value of an already initialized variable. | `age = 35;` |
| Re-declaration | Declaring the same variable name again in the same scope. | `var age;` |

**Important:** Declaration and initialization can happen in the same statement.

<br>

**Comparison of var, let, and const**
| Feature | `var` | `let` | `const` |
|---|---|---|---|
| Initialization during declaration | Optional | Optional | Mandatory |
| Re-declaration in same scope | Allowed | Not allowed | Not allowed |
| Re-assignment | Allowed | Allowed | Not allowed |
| Re-initialization | Allowed through redeclaration | Not allowed | Not allowed |
| Hoisting | Yes (returns undefine) | Yes (Throws ReferenceError) | Yes (Throws ReferenceError) |


**Hoisting**
- Hoisting refers to behavior of allocating memory for variable and function declarations during the compilation phase—making it appear as though declarations are moved to the top of their containing scope before code execution.
- Only declarations are hoisted; initializations (assignments) stay in their original place

<br>

|Keyword|When to use|
|---|---|
|var|Avoid it in modern code|
|let|When the variable's value needs to change|
|const|When the variable should not be reassigned|

<br>

| Scope | `var` | `let` | `const` |
|---|---|---|---|
| Global scope | Yes | Yes | Yes |
| Function scope | Yes | Yes | Yes |
| Block scope | No | Yes | Yes |

<br>

**Primitive Data Types**
Primitive data types represent single, immutable values. They are stored and copied as values rather than as references to objects.
| S.No. | Data Type | Description |
|---|---|---|
| 1 | String | Represents textual data, such as names, words, and sentences. |
| 2 | Number | Represents both integer and floating-point numeric values, including special values such as Infinity and NaN. |
| 3 | BigInt | Represents integers larger than the safe integer limit of the Number data type. |
| 4 | Boolean | Represents logical values: true or false. |
| 5 | Undefined | Represents a variable that has been declared but has not been assigned a value. |
| 6 | Null | Represents the intentional absence of any object value. |
| 7 | Symbol | Represents a unique and immutable identifier, commonly used as object property keys. |

<br>

**Non-Primitive (Reference) Data Types**
Non-primitive data types are objects that can store collections of values or more complex structures. Variables holding these values store references to objects rather than directly storing the objects themselves.
| S.No. | Data Type | Description |
|---|---|---|
| 1 | Object | Stores data in key-value pairs and can contain properties and methods. |
| 2 | Array | Stores an ordered collection of values and allows access using numeric indexes. |
| 3 | Function | Represents a reusable block of code that can be executed when called; functions are also objects in JavaScript. |
| 4 | Date | Represents dates and times and provides methods to work with them. |
| 5 | RegExp | Represents regular expressions used for pattern matching and text searching. |
| 6 | Map | Stores key-value pairs and allows keys of any data type. |
| 7 | Set | Stores a collection of unique values without duplicates. |
| 8 | WeakMap | Stores key-value pairs with weakly held object keys, allowing garbage collection when keys are no longer reachable elsewhere. |
| 9 | WeakSet | Stores unique objects using weak references, allowing garbage collection when those objects are no longer reachable elsewhere. |
| 10 | Error | Represents runtime and other application errors, including their messages and stack information. |
| 11 | Promise | Represents the eventual success or failure of an asynchronous operation. |
| 12 | TypedArray | Provides array-like views for working with binary numeric data in memory. |
| 13 | ArrayBuffer | Represents a fixed-length block of raw binary data. |
| 14 | DataView | Provides a way to read and write different numeric data types within an ArrayBuffer. |
