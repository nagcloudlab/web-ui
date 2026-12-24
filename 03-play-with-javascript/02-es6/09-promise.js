

//---------------------------------------------------
// Intro to Promises and async/await in JavaScript
//---------------------------------------------------

function getCoffee(){
    return new Promise(function(resolve, reject){
        setTimeout(function(){
            const result="coffee ready"
            console.log(`Barista - resolving coffee`);
            resolve(result); // push result to promise
        }, 3000);
    });
}

async function doDrink(){
    try{
        const coffee = await getCoffee();
        console.log(`received coffee: ${coffee}`);
    }catch(error){
        console.log(`failed to get coffee: ${error}`);
    }
}

// doDrink();
// console.log(`we can continue executing without waiting for coffee`);


//---------------------------------------------------
// Promise.all
//---------------------------------------------------


const getAccountBalance = function(){
    return new Promise(function(resolve, reject){
        setTimeout(function(){
            const result="balance = ₹1000.00"
            console.log(`Bank - resolving account balance`);
            resolve(result); // push result to promise
            // console.log(`Bank - rejecting account balance`);
            // reject(`failed to get account balance`); // reject the promise
        }, 2000);
    });
}


const getAccountTransactions = function(){
    return new Promise(function(resolve, reject){
        setTimeout(function(){
            const result="transactions = [...]"
            console.log(`Bank - resolving account transactions`);
            resolve(result); // push result to promise
        }, 2500);
    });
}

// Promise.all([getAccountBalance(), getAccountTransactions()])
// .then(function(results){
//     console.log(`received all results: ${results}`);
// }).catch(function(error){
//     console.log(`failed to get all results: ${error}`);
// });



//---------------------------------------------------
// Promise.race - New Example
//---------------------------------------------------

const vegFood = function(){
    return new Promise(function(resolve, reject){
        setTimeout(function(){
            const result="veg food ready"
            console.log(`Chef - resolving veg food`);
            resolve(result); // push result to promise
        }, 3000);
    });
}

const nonVegFood = function(){
    return new Promise(function(resolve, reject){
        setTimeout(function(){
            const result="non-veg food ready"
            console.log(`Chef - resolving non-veg food`);
            resolve(result); // push result to promise
        }, 2000);
    });
}

// Promise.race([vegFood(), nonVegFood()])
// .then(function(result){
//     console.log(`received first result: ${result}`);
// }).catch(function(error){
//     console.log(`failed to get first result: ${error}`);
// });





//---------------------------------------------------
// Promise chaining
//---------------------------------------------------

function getResponse(){
    return new Promise(function(resolve, reject){
        setTimeout(function(){
            // JSON response simulation
            const result = { 
                number: 12345,
                balance: "₹1000.00",
                type: "savings"
             };
            console.log(`Server - resolving response`);
            resolve(JSON.stringify(result)); // push result to promise
        }, 2000);
    });
}

// getResponse()
// .then(function(response){
//     const parsedResult = JSON.parse(response);
//     return parsedResult; // New Promise
// })
// .then(function(parsedResult){
//     console.log(`parsed response:`, parsedResult);
// }).catch(function(error){
//     console.log(`failed to get parsed response: ${error}`);
// });


//-----------------------------------------------------
// backend api call with Promise
//-----------------------------------------------------



async function getTop5Todos(){
    // http-call from browser : fetch API
    const url = "https://jsonplaceholder.typicode.com/todos?_limit=5";
    try {
        const response = await fetch(url);
        const todos = await response.json();
        console.log(`Top 5 Todos:`, todos);
    } catch (error) {
        console.log(`Failed to get Top 5 Todos: ${error}`);
    }
}

// getTop5Todos();