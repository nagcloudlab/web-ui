"use strict";


//data-types

// ------------------------------------------
// A. Primitive data types => Values ( Immutable )
// ------------------------------------------
// - String
// - Number
// - Boolean
// - Undefined
// - Null
// - Symbol
// - BigInt
// B. Reference data types => Objects ( Mutable )

// ------------------------------------------
// String
// ------------------------------------------
var tnrName = "Nag";
var companyName = 'Revature';
var message = `Hello, i am ${tnrName} from ${companyName}!`;
var multiLineMessage = `
line 1
line 2
line 3
line 4
`;

// ------------------------------------------
// Number
// ------------------------------------------
var age = 30;
var pi = 3.14;

// ------------------------------------------
// Boolean
// ------------------------------------------
var isMarried = false;
isMarried = true;

// ------------------------------------------
// Undefined
// ------------------------------------------
var someVar;

// ------------------------------------------
// Null
// ------------------------------------------
var emptyValue = null;

// ------------------------------------------
// BigInt
// ------------------------------------------
var bigNumber = 1234567890123456789012345678901234567890n;


// values -> immutable

// ------------------------------------------
// B. Reference data types -> Objects ( Mutable )
// ------------------------------------------

// How to create an object ? 
// using 'constructor function'  aka 'function-based class'

// object
    // - data ( state )
    // - behavior ( methods )


// function Person(name, age) {
//     this.name = name;
//     this.age = age;
// }
// Person.prototype.sayName = function() {
//     console.log(`My name is ${this.name}`);
// }
// Person.prototype.sayAge = function() {
//     console.log(`My age is ${this.age}`);
// }

// from 2015 (ES6) we have 'class' syntax for creating objects

class Person {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    sayName() {
        console.log(`My name is ${this.name}`);
    }
    sayAge() {
        console.log(`My age is ${this.age}`);
    }
}

var p1=new Person("Nag", 43);
var p2=new Person("Riya", 11);


// Object.preventExtensions(p1); // prevent adding new properties dynamically
// p1.address = "chennai-india"; 

// Object.seal(p2); // prevent adding/removing properties dynamically, but existing properties can be modified
// delete p2.age; // removing a property dynamically

// Object.freeze(p1); // prevent adding/removing/modifying properties dynamically
// p1.age=45;

//----------------------------------------------
// How to access object properties ?
// ------------------------------------------
// 1. Dot notation
console.log(p1.name);
console.log(p1.age);

// 2. Bracket notation
console.log(p1["name"]);
console.log(p1["age"]);

// We must use bracket notation when the property name contains special characters or spaces

p1["home address"] = "chennai-india";
console.log(p1["home address"]);
//----------------------------------------------