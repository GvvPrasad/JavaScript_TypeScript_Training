// JavaScript converts the empty string into the number 0 during loose equality comparison
console.log(0 == ''); //true

// JavaScript has a special loose equality rule that considers null and undefined equal to each other.
console.log(null == undefined); // true

// JavaScript does not convert null into 0 when comparing it with a number using the loose equality operato
console.log(null == 0); // flase

// JavaScript converts the string '1' into the number 1 because the other operand is already a number.
console.log('1' == 1); // true

// This is slightly more complicated because JavaScript performs multiple conversions.
// [] - Empty Array/Object -> empty string -> Number 0
// false -> Number 0
// 0 == 0 -> True
console.log([] == false); // true

/* JavaScript follows a special rule for NaN (Not-a-Number).
Even when comparing NaN with itself, the result is always false using both == and ===.
- NaN represents an invalid or unrepresentable numeric result.
- It is not equal to itself.
- To check whether a value is NaN, use Number.isNaN().
*/
console.log(NaN == NaN); // false

// List all eight falsy values and prove each with Boolean().
const falsy = [false, 0, -0, 0n, '', null, undefined, NaN];
console.log(falsy.map(Boolean));

// A user sets volume to 0 and a title to ''. Apply the defaults 50 and 'Untitled' with || and then with ??. Which is correct?
/*
The correct solution is to use the Nullish Coalescing Operator (??) instead of the Logical OR Operator (||) when you want to preserve valid values like 0 and an empty string ('').

Our requirement is to apply default values only when the user has not provided a value (null or undefined)
*/

const settings = { volume: 0, title: '' };
console.log(settings.volume || 50, settings.title || 'Untitled'); // -> 50 Untitled (wrong)
/*
The || operator checks whether the left-hand value is truthy or falsy.
- 0 is falsy, so JavaScript selects 50.
- '' is falsy, so JavaScript selects 'Untitled'.
*/

console.log(settings.volume ?? 50, settings.title ?? 'Untitled'); // -> 0 '' (right)
/*
The ?? operator checks whether the left-hand value is null or undefined.
- 0 is neither null nor undefined, so JavaScript keeps 0.
- '' is neither null nor undefined, so JavaScript keeps the empty string.

The correct choice is ?? because zero volume and an empty title are valid user-provided values that should be preserved.
*/

// Show what Object.is says about NaN and -0.
console.log(Object.is(NaN, NaN), Object.is(0, -0));