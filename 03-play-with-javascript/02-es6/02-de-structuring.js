


/*

destructuring in JavaScript allows you 
to unpack values from arrays or properties from objects 
into distinct variables.

*/


// 1. array destructuring

const names = ["Alice", "Bob", "Charlie"];
// manual way
const firstName = names[0];
const secondName = names[1];
const thirdName = names[2];

const [first, second, third] = names;

//----

let numbers=[10, 20, 30,40,50,60,[70,80]]
const [num1, num2, num3,num4=0,,num6,[num7,num8]] = numbers;


// 2. object destructuring 

const person = {
    name: "Alice",
    age: 25,
    city: "New York"
};

// manual way
const personName = person.name;
const personAge = person.age;
const personCity = person.city;

// using object destructuring
const { name, age, city } = person;

// renaming variables while destructuring
const { name: pName, age: pAge, city: pCity } = person;






function Todo({ title, completed }) {
    //let { title, completed } = props;
    return `<div>
                <h1>${title}</h1>
                <p>${completed}</p>
            </div>`;
}

const todo = {
    title: "Learn Spread Syntax",
    completed: false
};
console.log(Todo(todo));