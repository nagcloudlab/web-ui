


/*
Collections in JavaScript

1. array aka list. ==> ordered collection of elements, can contain duplicates
2. set ==> collection of unique elements
3. map ==> collection of key-value pairs

*/

// 1. array
const arr = [1, 2, 3, 3, 4];
console.log(arr.length); // 5
console.log(arr[0]); // 1
console.log(arr[3]); // 3


// 2. set
const set = new Set([1, 2, 3, 3, 4]);
console.log(set.size); // 4
console.log(set.has(3)); // true
console.log(set.has(5)); // false

// 3. map

const objLiteral = { 
    a: 1, 
    b: 2, 
    c: 3 
};

const map = new Map()
map.set('a', 1);
map.set('b', 2);
map.set('c', 3);


// obj literal.  vs map

// - Object literal is simpler and more concise for static key-value pairs
// - Map is more powerful for dynamic keys and has useful methods like size, get, set, has

// Owner -> Car

let owner1={name: 'Alice'};
let owner2={name: 'Bob'};

let car1={model: 'Toyota'};
let car2={model: 'Honda'};

// Using Map to associate owners with their cars
const ownerCarMap = new Map();
ownerCarMap.set(owner1, car1);
ownerCarMap.set(owner2, car2);

console.log(ownerCarMap.get(owner1)); // {model: 'Toyota'}
console.log(ownerCarMap.get(owner2)); // {model: 'Honda'}


//---------
// WeakMap
// - Similar to Map but keys must be objects and are weakly referenced
// - Useful for associating data with objects without preventing garbage collection

const weakMap = new WeakMap();
weakMap.set(owner1, car1);
weakMap.set(owner2, car2);

console.log(weakMap.get(owner1)); // {model: 'Toyota'}
console.log(weakMap.get(owner2)); // {model: 'Honda'}


//----------------------------------------

owner1 = null; // Now the entry in weakMap can be garbage collected if no other references exist


// how many entries are in the weakMap now?
// We cannot directly check the size of a WeakMap, unlike a Map, because its entries are weakly held and may be garbage collected at any time.
