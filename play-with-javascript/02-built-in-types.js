
//------------------------------------
// built-in types in JavaScript
//------------------------------------

// 1. Object

var o1=new Object(); // extensible object
o1.name = "Nag";
o1.age = 30;

// or using object literal syntax

var o2 = {
    name: "Nag",
    age: 30
}
console.log(o2);


// 2. Array

var a1 = new Array(); // extensible array
a1.push(10);
a1.push(20);

// or using array literal syntax

var a2 = [10, 20];
console.log(a2);

// 3. Function

var add=new Function("x", "y", "return x+y;");
console.log(add(10, 20));

// or using function declaration syntax

function sum(x, y) {
    return x + y;
}
console.log(sum(10, 20));

// 4. RegExp

// ssn pattern: xxx-xx-xxxx
var userInput = "123-45-6789";
var pattern1 = new RegExp("\\d{3}-\\d{2}-\\d{4}");

// or using regex literal syntax
var pattern2 = /\d{3}-\d{2}-\d{4}/;
console.log(pattern2.test(userInput));

// 5. Date

var d1 = new Date(); // current date and time
console.log(d1);

// or using date literal syntax
var d2 = new Date("2024-06-15");
console.log(d2);



//---------------------

function transfer(amount,fromAcc,toAcc) {
    // validate the transfer
    var availableBalance = 1000.00;
    if (amount > availableBalance) {
        throw new Error("Insufficient balance, cannot transfer the requested amount., balance available: " + availableBalance);
    }
}


try{
    transfer(5000, "acc1", "acc2");
}catch(e){
    // handle the error
    // -> log the error message
    // -> provide friendly feedback to the user
    // -> re-throw the error if necessary
    // -> clean up resources if necessary
    console.error(e.message);
}

// built-in Error type in JavaScript
// - TypeError
// - ReferenceError
// - SyntaxError
// - RangeError
// - EvalError
// - URIError