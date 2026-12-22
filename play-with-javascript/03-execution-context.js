

/*

Execution context aka scope in JavaScript:
-----------------------------------------

 -> stack-frame / memory which holds given args and local variables
 -> by default, the global execution context is created with .js file execution

 context has 2 phases:
 
 -> creation phase
     => any variable declared with 'var' keyword, is hoisted and initialized with 'undefined'
 -> execution phase
    => code is executed line by line, and variables are assigned their actual values


    // every function call creates a new execution context 
    // which is a child of the context in which function has been declared

*/

//---------------------------------------------
// Quiz1
//---------------------------------------------
// var v=10;
// function f1() {
//     // v=undefined during creation phase of f1-context
//     console.log(v);
//     var v=20;
// }

// f1(); // f1-context <-- global-context


//---------------------------------------------
// Quiz2
//---------------------------------------------

// var v=10;
// function f2() {
//     function f3() {
//         console.log(v);
//     }
//     f3(); // f3-context <-- f2-context
//     var v=20
// }
// f2();  // f2-context <-- global-context




//---------------------------------------------
// Quiz3
//---------------------------------------------

// var v=10;
// var v=20;

// var v=10;
// if(true){
//     var v=20;
// }
// console.log(v); 



// 'var' keyword has 3 characteristics:
//--------------------------------
// 1. Function-scoped
// 2. Hoisted and initialized with 'undefined'
// 3. Can be redeclared within the same scope

// Solution: 
// => use 'let' or 'const' keywords instead of 'var' to have block-scoped variables ( ES6 / ECMAScript 2015 )


// console.log(v); // ReferenceError: Cannot access 'v' before initialization
// let v=10;


// SyntaxError: Identifier 'v' has already been declared
// let v=10;
// let v=20;

// let v=10;
// if(true){
//     let v=20; // block-scoped variable
// }
// console.log(v);


//---------------

//const v=10;
// v=20; // TypeError: Assignment to constant variable
// const v=30; // SyntaxError: Identifier 'v' has already been declared



const trainer={
    name: "Nag",
}
trainer.name="Brayan";

// trainer={}


// Summary:

// - use 'let' for mutable references
// - use 'const' for immutable references
// - avoid using 'var' for variable declarations


//------------
// Quiz
//------------

for(let i=0;i<3;i++){
    for(let i=0;i<3;i++){
        console.log("hello");
    }
}