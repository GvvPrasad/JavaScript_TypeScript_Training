// Sum the numbers 1 to 100 with a for loop.
let total = 0;
for (let i = 1; i <= 100; i++) {
total += i;
}    
console.log(total);


// Build an array for 1 to 15 where multiples of 3 become Fizz, multiples of 5 become Buzz, and both become FizzBuzz.
const result = [];

for (let i = 1; i <= 15; i++) {

    if (i % 3 === 0 && i % 5 === 0) {
        result.push("FizzBuzz");
    }
    else if (i % 3 === 0) {
        result.push("Fizz");
    }
    else if (i % 5 === 0) {
        result.push("Buzz");
    }
    else {
        result.push(i);
    }
}

console.log(result);


// Print each fruit with its index using for...of and entries().
/*
fruits.entries() returns an array iterator containing [index, value] pairs for every element
*/
const fruits = ['apple', 'banana', 'cherry'];

for (const [index, fruit] of fruits.entries()) {
  console.log(`${index}: ${fruit}`);
}


// Show what for...in gives for an array and why for...of is better there.
/*
Both iterate over arrays, but they return different things.
- for...in returns the array's indexes (keys).
- for...of returns the array's actual values.

for...of is preferred because it directly returns array values and provides cleaner, more readable code
*/

const newfruits = ["Apple", "Banana", "Mango"];

for (const index in fruits) {
    console.log(newfruits[index]);
}

for (const fruit of newfruits) {
    console.log(fruit);
}

// Count the steps of the Collatz sequence from 27 to 1 using while (halve even numbers, otherwise triple and add 1).
let num = 27;
let steps = 0;

while (num !== 1) {

    if (num % 2 === 0) {
        num = num / 2;       // If even, divide by 2
    }
    else {
        num = (num * 3) + 1; // If odd, multiply by 3 and add 1
    }

    steps++;
}

console.log("Total steps:", steps);

// List the prime numbers below 30 using a labelled continue.
let primes = [];

outerLoop:
for (let i = 2; i < 30; i++) {
    for (let j = 2; j < i; j++) {
        if (i % j === 0) {
            continue outerLoop;
        }
    }
    primes.push(i);
}
console.log(primes);