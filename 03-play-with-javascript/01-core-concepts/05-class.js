


// before 2015

// function Person(name, age) {
//     this.name = name;
//     this.age = age;
// }
// Person.prototype.sayName = function() {
//     console.log(`im ${this.name}`);
// };
// Person.prototype.sayAge = function() {
//     console.log(`im ${this.age}`);
// };

// after 2015 (ES6)

class Person {
    constructor(name, age) {
        this.name = name;
        this.age = age;
        console.log("Person constructor called");
    }
    sayName() {
        console.log(`im ${this.name}`);
    }
    sayAge() {
        console.log(`im ${this.age}`);
    }
}

// const person1 = new Person("Alice", 0);

class Employee extends Person {
    constructor(name, age, salary, position) {
        super(name, age);
        this.salary = salary;
        this.position = position;
        console.log("Employee constructor called");
    }
    saySalary() {
        console.log(` -- confidential ---`);
    }
    sayPosition() {
        console.log(`im ${this.position}`);
    }
    askForRaise() {
        return this.salary * 0.2; // example: asking for a 10% raise
    }
}

// const employee1 = new Employee("Bob", 30, 50000, "Developer");


class Boss extends Employee {
    askForRaise() {
        return super.askForRaise() + this.salary * 0.3; // example: asking for a 30% raise
    }
}

const boss1 = new Boss("Charlie", 50, 100000, "CEO");


//--------------------------------
// class's state & behavior -> 'static' members
//--------------------------------

class Todo{
    static nextId = 1;
    constructor(title, completed) {
        this.id = Todo.nextId++;
        this.title = title;
        this.completed = completed;
    }
    static resetNextId() {
        Todo.nextId = 1;
    }
}

const todo1 = new Todo("Learn JavaScript", false);
const todo2 = new Todo("Learn ES6", true);
const todo3 = new Todo("Learn Classes", false);

console.log(todo1.id); // 1
console.log(todo2.id); // 2
console.log(todo3.id); // 3
console.log(Todo.nextId); // 4

Todo.resetNextId();
console.log(Todo.nextId); // 1