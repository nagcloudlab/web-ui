
"use strict"

// 2 ways to create functions in JavaScript
// 1. function declaration
// 2. function expression (including arrow functions)

//----------------------------------------------------------
// regular function expression vs arrow function expression
//----------------------------------------------------------

const getPrice1=function(count){
    return count * 100
}
const getPrice2= count=> count * 100

//-----------------------------------------------------
// Why use arrow functions? 
// 1. Shorter syntax i.w concise code
// 2. Lexical `this` binding
//-----------------------------------------------------

// 1. Shorter syntax
const numbers=[1,3,5,7,9,2,4,6,8,10]
numbers.sort((x,y)=>x-y)
// console.log(numbers)

//-----------------------------------------------------

// 2. Lexical `this` binding


// const regularFunction=function(){
//     console.log(this)
// }

// const arrowFunction=()=>{
//     console.log(this)
// }

// regularFunction()
// arrowFunction()

//-----------------------------------------------

function f1(){
    const regularFunction=function(){
        console.log(this)
    }
    const arrowFunction=()=>{
        console.log(this)
    }
    regularFunction() // undefined, because regularFunction's `this` is not bound
    arrowFunction() // alice, because arrowFunction lexically binds `this` from f1
}

const alice={name:'Alice'}
const bob={name:'Bob'}

// f1.call(alice) // f1-context owned by alice
// f1.call(bob) // f1-context owned by bob


// In summary:
// - Regular functions have their own `this` context.
// - Arrow functions lexically bind `this` from the surrounding scope.
// in-simple-words:
// - Regular functions: `this` depends on how the function is called.
// - Arrow functions: `this` is inherited from the surrounding scope. ( obj who created the arrow function )


//-----------------------------------------------


function doTeach(subject){
    console.log(this.name +" teaches " + subject )
    // const askQuestion=function(question){
    //     console.log(this.name + " answers - " + question)
    // }
    const askQuestion=(question)=>{
        console.log(this.name + " answers - " + question)
    }
    console.log("teaching ends")
    return askQuestion;
    
}

const trainer1={name:'Alice'}
const trainer2={name:'Bob'}

// const askQuestion = doTeach.call(trainer1, 'JavaScript') 
// askQuestion.call(trainer1, "Q1")
// askQuestion("Q1")
// askQuestion.call(trainer2, "Q2") // this will still use trainer1's context because askQuestion is an arrow function

// imp-note : arrow-functions cannot be binded to a different `this` context using call/apply/bind


//--------------------------------------------------------------

// Quiz-1
const invoice={
    number: 123,
    process: function(){
        console.log(this.number + " - processed partially")
        return ()=>{
            console.log(this.number + " - fully processed")
        }
    }
}

const completeProcess = invoice.process()
completeProcess()


//--------------------------------------------------------------
