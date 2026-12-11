// Write greet(name = 'friend') that returns Hello, name.
function greet(name){
    console.log('Hello ' + name);
};

greet('prasad');

// Write sum(...nums) that adds any number of arguments.
/*
rest parameter (...nums) to accept any number of arguments
...nums collects all arguments into an array.
reduce() iterates through the array.
total + num adds each number to the running total.
0 is the initial value.
*/
function sum(...nums) {
    return nums.reduce((total, num) => total + num, 0);
}

console.log(sum(1, 2, 3));       
console.log(sum(10, 20, 30, 40)); 
console.log(sum(5));              
console.log(sum());               


// Write makeMultiplier(factor) that returns a function multiplying its argument by factor.
/*
Initially variable triple is called, which called makeMultiplier(5) that return a function '(x)=> x * 5'
Now triple function is called from console '(x)=> x * 5' -> '(2)=> 2 * 5' = 10
*/
function makeMultiplier(factor){
    return (x)=> x * factor;
}
const triple =  makeMultiplier(5);
console.log(triple(2));


// Write applyTwice(fn, value) and use it to add 3 twice.
function applyTwice(fn, value) {
  return fn(fn(value));
}

const addThree = (x) => x + 3;
const result = applyTwice(addThree, 10); // 16


// Write an arrow function that returns the object { id, label } and show the parentheses requirement.
const makeTag = (id, label) => ({ id, label });
console.log(makeTag(1, 'new')); // -> { id: 1, label: 'new' }
// without parentheses the braces are read as a function body and nothing is returned
const broken = (id) => { id };
console.log(broken(1)); // -> undefined

// Fix addItem so it returns a new array instead of changing the one it receives.
const addItem = (list, item) => [...list, item];
const original = ['a'];
const updated = addItem(original, 'b');
console.log(original, updated);``