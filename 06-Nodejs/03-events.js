
// Node.js = Event-driven, non-blocking I/O model
const EventEmitter = require('events');

class Door extends EventEmitter {
    open() {
        console.log("Door is opened");
        this.emit("open");
    }
    close() {
        console.log("Door is closed");
        this.emit("close");
    }
}

const door = new Door(); // EventEmitter instance ( similar to button in browser)

// Light Module reacting to door events
door.on("open", () => {
    console.log("Event: Door opened");
    console.log("Light is turned on");
});

door.on("close", () => {
    console.log("Event: Door closed");
    console.log("Light is turned off");
});

// Fan Module reacting to door events
door.on("open", () => {
    console.log("Fan is turned on");
});

door.on("close", () => {
    console.log("Fan is turned off");
});



setTimeout(() => {
    door.open();
    setTimeout(() => {
        door.close();
    }, 2000);
}, 1000);