




function hello(){
    console.log("Hello");
}
function hi(){
    console.log("Hi");
}

function greet(){
    console.log("--------")
    hello();
    hi();
    console.log("--------")
}

export default greet;
export { hello, hi };