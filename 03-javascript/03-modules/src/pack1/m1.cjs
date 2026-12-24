// CommonJS module (.cjs => always CJS, even with "type": "module")

// CJS -> ESM interop: require() of an ESM file returns its namespace object
const en = require('../greeting/en.js');

function greet() {
    console.log("Hello from m1!");
    en.hi();            // named export
    // en.default();    // default export lives on .default
}

module.exports = greet; // CJS
