


/*


Function in JavaScript:
-----------------------

 -> block of code designed to perform a particular task
 -> can be invoked/called multiple times

*/

// How to create a function ?
// 2 ways
// 1. Function Declaration
// 2. Function Expression

//----------------------------------------
// a. Function Declaration
//----------------------------------------

// - Named function
// - Always hoisted to the top of their scope 
// - function created while context-creation phase of execution context (hoisted)

// console.log(add(2, 3)); // this works because function declarations are hoisted

// function add(a, b) {
//     let result = a + b;
//     return result;
// }

// console.log(add(2, 3)); // this works too

//----------------------------------------
// b. Function Expression
//----------------------------------------

// - Anonymous function assigned to a variable
// - Not hoisted, only available after the line where defined


// console.log(add(2, 3)); // this will throw an error because add is not defined yet

// let add=function(a, b) {
//     let result = a + b;
//     return result;
// };

// console.log(add(2, 3)); // works only after the function expression is defined


//----------------------------------------
// Function Parameters:
// ---------------------------------------

function f(x1, x2, x3, x4, x5) {
    console.log(arguments.length); // number of arguments passed
    for (let i = 0; i < arguments.length; i++) {
        console.log(arguments[i]); // log each argument individually
    }
    console.log(x1, x2, x3, x4, x5); // log each named parameter individually
}
// f(10, 20, 30, 40, 50, 60)


// ---------------------------------------
// Function with default parameters
// ---------------------------------------

// function greet(name="Guest"){
//     // if(name === undefined) {
//     //     name = "Guest";
//     // }
//     console.log(`Hello, ${name}!`);
// }
// greet("Alice");
// greet()


// ---------------------------------------
// Function with rest parameters
// ---------------------------------------

// rest-param -> array of remaining arguments

function sum(n1,n2,...rest) {
    let total = n1 + n2;
    for (let i = 0; i < rest.length; i++) {
        total += rest[i];
    }
    return total;
}
// console.log(sum(1, 2, 3, 4, 5)); // 15
// console.log(sum(1, 2)); // 3
// console.log(sum(1, 2, 3)); // 6

// realtime example of rest parameters
function multiply(factor, ...numbers) {
   let r=[]
   for (let i = 0; i < numbers.length; i++) {
       r.push(numbers[i] * factor);
   }
   return r;
}
// console.log(multiply(2, 1, 2, 3)); // [2, 4, 6]
// console.log(multiply(3, 1, 2, 3,4)); // [3, 6, 9, 12]

// ---------------------------------------
//  Principles of Functions
// ---------------------------------------

// Functions are first-class citizens in JavaScript

    // a. functions can be assigned to variables
    // b. parameter of functions can be other functions (callback functions)
    // c. functions can return other functions

// -------------------------------------------
// a. functions can be assigned to variables 
// -------------------------------------------

// function greet(name="Guest"){
//     console.log(`Hello, ${name}!`);
// }
// greet("Alice"); // calling the function

// let sayHello = greet; // assigning the function to a variable
// sayHello("Bob"); // calling the function through the variable

// ----------------------------------------------------------
// b. parameter of functions can be other functions (callback functions)
// -------------------------------------------

function greet(name="Guest", fn ) {
    console.log(`🌸🌸🌸🌸🌸🌸🌸🌸🌸🌸🌸`);
    if (fn) {
        fn(name);
    }else{
        console.log(`Hello, ${name}!`);
    }
    console.log(`🌸🌸🌸🌸🌸🌸🌸🌸🌸🌸🌸`);
}

// greet("Alice");

//------------------------------
// Spanish Module
//------------------------------

const spanishGreeting = function(name) {
    console.log(`¡Hola, ${name}!`);
};
// greet("Bob", spanishGreeting); // calling the function with an Spanish greeting


//----------------
// Example
//----------------

// sorting is 2 steps
// - compare elements
// - swap elements if necessary

const numbers=[1,3,5,7,9,2,4,6,8,10]
// console.log(numbers);
// sort the numbers array in ascending order
const compareFn=function(a,b){
    // if a === b, return 0 // No swap needed
    // if a > b, return 1 // Swap needed
    // if a < b, return -1 // No Swap needed
    if (a === b) return 0;
    if (a > b) return 1;
    if (a < b) return -1;
}
numbers.sort(compareFn) 
// console.log(numbers);


// ----------------------------------------------------------
// c. functions can return other functions
// -------------------------------------------

function multiplier(factor) {
    return function(number) {
        return number * factor;
    };
}

const double = multiplier(2);
const triple = multiplier(3);

// console.log(double(5)); // 10
// console.log(triple(5)); // 15


//------------------------------------------------
// Exercise
//-----------------------------------------------

// design issues

// => code tangling aka tightly coupled logic
// => code scattered logic

// Solution : HOF (Higher-Order Function) 

function hello(){
    console.log("Hello"); // greeting-logic
}
function hi(){
    console.log("Hi"); // greeting-logic
}
function bye(){
    console.log("Bye"); // greeting-logic
}

// HOF (Higher-Order Function) to add emoji to greeting functions
function withEmoji(fn, emoji="😁") {
    return function() {
        fn();
        console.log(emoji); // smile-emoji-logic
    };
}

// HOF (Higher-Order Function) to add authentication check to greeting functions
function withAuth(fn) {
    return function() {
        console.log("👮🏻")
        fn();
    };
}

const helloWithAuthAndEmoji = withEmoji(withAuth(hello),"☺️");
// helloWithAuthAndEmoji();




//-------------------------------------------
// Function Closures
//-------------------------------------------

// A closure is a function that "remembers" the environment in which it was created.
// In this example, the inner function `learn` forms a closure over the variable `notes` defined in the outer function `teach`.

function teach(subject) {
    console.log("teaching " + subject);
    let notes = subject + " notes";
    let fun="bla bla bla";
    function learn() {
        // debugger;
        console.log("learning with " + notes);
    }
    console.log("teaching ends");
    return learn;
}


// const learnJS = teach("JavaScript");
// learnJS();
// learnJS();

//-------------------------------------------
// Where we use closures?
//-------------------------------------------

// #1 Data encapsulation  ( Module Pattern )

// e.g counter module
// - count
// - increment
// - getCount


// - IIFE (Immediately Invoked Function Expression) to create a counter module with private state
// - self-executing function to initialize the counter module

// why we need IIFE? -> to define module with private state and avoid polluting global scope

// 2 modules standards 
// - cj (CommonJS)
// - esm (ES Modules)

const counter = (function counterInit(){
    console.log("counterInit called");
    // private variable
    let count=0; // this variable in function-scope, accessible only within this function
    // public API
    function increment() {
        count++;
    }
    function getCount() {
        return count;
    }
    return {
        increment: increment,
        getCount: getCount
    };
})()

// const counter1 = counterInit(); // closure instance for counter1
// counter1.increment();
// counter1.increment();
// console.log(counter1.getCount()); // 2

// const counter2 = counterInit(); // closure instance for counter2
// console.log(counter2.getCount()); // 0


// counter.increment();
// counter.increment();
// console.log(counter.getCount()); // 2

//-----------------------------------------
// #2 Function factories
//-----------------------------------------

// HOF (Higher-Order Function) that takes a function as input and returns a new function
function withEmoji(fn, emoji="😁") {
    return function() {
        fn();
        console.log(emoji);
    };
}

function hello() {
    console.log("Hello!");
}

const helloWithEmoji = withEmoji(hello);
// helloWithEmoji();


//-----------------------------------------
// #3 to capture `this` in closures
//-----------------------------------------

// function fn() {
//     console.log("Function called");
// }
// window.setInterval(fn, 1000); // call fn every 1000ms (1 second)

// Quiz ?

function Person(name,count) {
    this.name = name; // this => instance of Person
    this.count = count;
    const personRef = this; // store reference to the Person instance
    function intervalEvenHandler() {
        console.log("tick.");
        personRef.count++; // this refers to the global object (window) in this context, not the Person instance
        console.log(personRef.name + " count: " + personRef.count); // Alice - 1, 2, 3 ...
    }
    window.setInterval(intervalEvenHandler, 1000);
}

const person1 = new Person("Alice", 0);


//-----------------------------------------------