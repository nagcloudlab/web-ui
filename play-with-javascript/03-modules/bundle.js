(function(){function r(e,n,t){function o(i,f){if(!n[i]){if(!e[i]){var c="function"==typeof require&&require;if(!f&&c)return c(i,!0);if(u)return u(i,!0);var a=new Error("Cannot find module '"+i+"'");throw a.code="MODULE_NOT_FOUND",a}var p=n[i]={exports:{}};e[i][0].call(p.exports,function(r){var n=e[i][1][r];return o(n||r)},p,p.exports,r,e,n,t)}return n[i].exports}for(var u="function"==typeof require&&require,i=0;i<t.length;i++)o(t[i]);return o}return r})()({1:[function(require,module,exports){

// (function (exports, require, module, __filename, __dirname) {

    // Your JavaScript code goes here

    // const es=require('./es')
    // es.greet()

    let message = "Hello!";
    function greet() {
        console.log(message);
    }

    module.exports = {
        greet
    };

// });
},{}],2:[function(require,module,exports){


let message = "Hola!";
function greet() {
    console.log(message);
}

module.exports = {
    greet
};
},{}],3:[function(require,module,exports){

// (function (exports, require, module, __filename, __dirname) {

    // Your JavaScript code goes here
    const en=require('./en')
    const es=require('./es')

    module.exports = {
        en,
        es
    };

// });
},{"./en":1,"./es":2}],4:[function(require,module,exports){



const greeting=require('./ilabx-dec-greeting')
greeting.en.greet()
greeting.es.greet()
},{"./ilabx-dec-greeting":3}]},{},[4]);
