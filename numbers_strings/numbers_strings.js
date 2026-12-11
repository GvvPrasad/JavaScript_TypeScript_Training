// Numbers, strings and template literals


// Show that NaN === NaN is false and test for NaN correctly.
/*
Use Number.isNaN(value) to reliably test if a value is NaN in JavaScript.
Because NaN is the only value in JavaScript that is not equal to itself (NaN === NaN evaluates to false)
Number.isNaN() checks if the value is strictly the NaN number value without converting its type first
*/
console.log(NaN === NaN);
console.log(Number.isNaN(NaN)); 

// Turn ' Hello, World! ' into the slug hello-world.
/*
In JavaScript, replaceAll(/[^a-z0-9\s]/g, '') removes every character from a string except lowercase letters, digits, and whitespace.
replaceAll(/\s+/g, '-') replaces every sequence of one or more whitespace characters in a JavaScript string with a single hyphen (-).
*/
const slug = '  Hello, World!  '
  .trim()
  .toLowerCase()
  .replaceAll(/[^a-z0-9\s]/g, '')
  .replaceAll(/\s+/g, '-');
console.log(slug);
