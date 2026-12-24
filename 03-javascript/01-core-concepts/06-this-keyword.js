"use strict";

/*

this => obj's reference, who owns the current execution context.

 -> by default 'global-context' owned by 'global-object
    -> in browser, 'global-object' is 'window' 
    
 -> by default every function's 'this' is the 'global-object' (in non-strict mode)
*/

//---------------------------------------------------------------

// Quiz-1
// console.log(this) // window 

//---------------------------------------------------------------

//Quiz-2
function f1(){
    console.log(this) // undefined in strict mode
}
// f1() // f1-context is undefined in strict mode

//---------------------------------------------------------------

// Pure function example
// A pure function is a function that, given the same input, 
// will always return the same output and does not have any side effects.

// function add(n1,n2){
//     let result = n1 + n2;
//     return result;
// }

// console.log(add(2,3))

//---------------------------------------------------------------

function sayName(){
    console.log(this) // undefined in strict mode
    console.log("im " + this.pName) // undefined.pName -> TypeError
}

// sayName() 

// function binding -> when function uses 'this'
// 2 types
// 1. static binding
// 2. dynamic binding

//---------------------------------------------------------------
// 1. static binding
//---------------------------------------------------------------

let p11={
    pName: "Alice",
    sayName:sayName // static binding
}
// p11.sayName()
let p12={
    pName: "Bob",
    sayName:sayName // static binding
}
// p12.sayName()
let p13={
    pName: "Charlie",
    sayName:function(){
        console.log(this)
        console.log("im " + this.pName)
    }
}
// p13.sayName()
    

//---------------------------------------------------------------
// 2. dynamic binding
//---------------------------------------------------------------

//-------------------------
// Revature module
//-------------------------

function doTraining(subject, duration){
    console.log(`
        The trainer - ${this.trainerName},
        teaching ${subject} for ${duration} weeks
        `)
}
// doTraining("JavaScript", 4) // Error in strict mode because 'this' is undefined


//-----------------------------
// External trainer
//-----------------------------

let trainer={
    trainerName: "Nag"
}
Object.preventExtensions(trainer)

let trainer2={
    trainerName: "Brayan"
}
Object.preventExtensions(trainer2)

//-----------------------------

// 3 ways , we do dynamic binding

// way-1: using call() method
// doTraining.call(trainer, "JavaScript", 1) // dynamic binding for week-1
// doTraining.call(trainer2, "Java", 2) // dynamic binding for week-1

// way-2: using apply() method
// doTraining.apply(trainer, ["JavaScript", 1])
// doTraining.apply(trainer2, ["Java", 2])

// call vs apply
// call: arguments are passed individually
// apply: arguments are passed as an array

// way-3: using bind() method
// const newFunc=doTraining.bind(trainer,"JavaScript", 1)
// newFunc() // dynamic binding using bind() method
// newFunc() // dynamic binding using bind() method

// In summary:
// call() and apply() invoke the function immediately with a specified 'this' context.
// bind() returns a new function with a specified 'this' context and optional arguments.


//------------------------------
// Quiz-3

// let pName= "A";

const p1={
    pName: "Nag",
    sayName: function(){
        // let pName= "B";
        console.log(this)
        console.log("im " + this.pName)
    }
}
// p1.sayName() 


//------------------------------


// Quiz:
const trainer1={
    trainerName: "Nag",
    doTeach(){
        console.log(this.trainerName+" is teaching")
        const trainerRef = this
        const askQues=function(question){
            console.log(trainerRef.trainerName+" is answering "+question)
        }
        console.log("Teaching ends")
        return askQues
    }
}

// const askQuesFn = trainer1.doTeach()
// askQuesFn("Q1")
// askQuesFn("Q2")

const newTrainer ={
    trainerName: "Brayan"
}
const askQuesFn2 = trainer1.doTeach.call(newTrainer)
askQuesFn2("Q3")
askQuesFn2("Q4")