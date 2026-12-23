

// example-1


function* sum(){
    console.log('Generator function started');
    let number1=yield "give me a number1";
    console.log('Number1:', number1);
    let number2=yield "give me a number2";
    console.log('Number2:', number2);
    let number3=yield "give me a number3";
    console.log('Number3:', number3);
    let sum = number1 + number2 + number3;
    console.log('Sum:', sum);
    return sum;
}

let generator = sum();

generator.next();  // request-1
generator.next(5); // request-2
generator.next(10); // request-3
const {value: result, done: status} = generator.next(15); // request-4
console.log('Result:', result);

