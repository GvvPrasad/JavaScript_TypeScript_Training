// Values, primitives and variables




// Declare a string, number, bigint, boolean, undefined, null and symbol and print the typeof of each.
const values =['Hello', 101, 100000, true, undefined, null, Symbol('id')];
function valuestypes(){
    for (let i = 0; i < values.length; i++){
        console.log(typeof(values[i]));
    };
};
valuestypes();


// Print typeof null, typeof [] and typeof function(){}. Which answer is misleading?
console.log('typeof null is the misleading one: null is a primitive, so test it with value === nul')
console.log(typeof(null));
console.log(typeof([]));
console.log(typeof(function(){}));


// Show that reassigning a const throws a TypeError, but pushing to a const array works.
const firstname = 'giduthuri';
const firstname = 'gvv';
const fruits = ['apple', 'orange'];
fruits.push('grape');
for(let i=0; i<fruits.length; i++){
    console.log(fruits[i])
};

// Show how var leaks out of a block while let does not.
{
  var leaky = 'visible outside';
  let scoped = 'only inside';
}
console.log(leaky);
console.log(scoped); // undefined (the name does not exist out here)

// Show why Number.MAX_SAFE_INTEGER + 2 is wrong and how bigint fixes it.
/*
Number.MAX_SAFE_INTEGER represents \(2^{53} - 1\), which is 9007199254740991
BigInt(...) converts that number into a BigInt primitive (9007199254740991n) so JavaScript can perform exact integer math beyond the standard 64-bit floating-point precision limit.
+ 2n adds another BigInt (2n) to it. Without BigInt, standard JavaScript numbers lose precision at this scale, causing Number inaccurately
*/
console.log(Number.MAX_SAFE_INTEGER + 2); 
console.log(BigInt(Number.MAX_SAFE_INTEGER) + 2n);

// Swap the values of two variables using a temporary variable.
let a = 1;
let b = 2;
let temp = a;
a = b;
b = temp;
console.log(a, b);