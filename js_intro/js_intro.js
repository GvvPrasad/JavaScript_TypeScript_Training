// What JavaScript and TypeScript are, and your first program

//  Print the text Hello, JavaScript
console.log('Hello, JavaScript');

// Print the version of Node.js that is running.
console.log(process.version);

// Print the three values 1, true and 'text' with a single console.log call.
console.log( 1, true, 'prasad');

// Print an array of two objects as a table, and print a message to the error stream.
console.table(
    [
        {name:'Gvv',
         age: 36   
        },
        {name:'Asus',
         age: 2   
        }
    ]
);
console.error('This is a error message system');

// Show that assigning to a variable that was never declared throws a ReferenceError in strict mode.
function strictmode(){
    'use strict';
    x=100;
    console.log(x)
};
strictmode(); 