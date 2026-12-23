
const person = {
    // data properties
    firstName: "Alice",
    lastName: "Smith",

    // accessor properties
    get fullName() {
        return `${this.firstName} ${this.lastName}`;
    },
    set fullName(name) {
        const parts = name.split(" ");
        this.firstName = parts[0];
        this.lastName = parts[1];
    }
};

const fullName = person.fullName; // Alice Smith // get
console.log(fullName); // Alice Smith
person.fullName = "Bob Johnson"; // set
console.log(person.fullName); // Bob Johnson // get
