

/*
    
Spread syntax in JavaScript allows 
an iterable such as an array or string to be expanded in places where zero 
or more arguments or elements are expected. 
It can also be used to spread properties of an object.

*/

// combining arrays using spread syntax
const arr1 = [1, 2, 3,4];
const arr2 = [5, 6, 7,8];
const combinedArr = [...arr1, ...arr2];
// console.log(combinedArr);


// spreading a string into an array of characters
const str="revature"
const strArr=[...str];
console.log(strArr);

// spreading an object into another object
const obj1 = {a: 1, b: 2};
const obj2 = {c: 3, d: 4};
const combinedObj = {...obj1, ...obj2};
console.log(combinedObj);

// spreading an array into function arguments

console.log(Math.max(1)); // 1
console.log(Math.max(1,2)); // 2
console.log(Math.max(70, 20, 30)); // 70

const numbers=[10, 20, 30, 40, 10, 70];
console.log(Math.max(...numbers)); // 70


