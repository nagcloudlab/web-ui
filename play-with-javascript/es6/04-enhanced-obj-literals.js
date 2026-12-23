

let pName = "Alice";
let pAge = 25;


// till es5 ( before es6 )
const person = {
    pName: pName,
    pAge: pAge,
    sayHello: function() {
        console.log(`Hello, my name is ${this.pName}`);
    },
    address: "123 Main St"
};

// from es6 onwards, (enhanced object literals)
const addressType = "office";
const personES6 = {
    pName,
    pAge,
    sayHello() {
        console.log(`Hello, my name is ${this.pName}`);
    },
    [addressType+"-address"]: "123 Main St"
};