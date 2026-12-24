


/*
    data-structure: a memory-layout with many data items
    iterator: an object that enables traversing through the data items one by one
    data-structure + iterator = iterable
*/


/*
    any object with Symbol.iterator property is iterable
*/

let box={
    _items: [], // private storage for items
    add(item){
        this._items.push(item);
    },
    [Symbol.iterator]:function(){
        const boxRef = this;
        let index = 0;  
        return {
            next: function(){
                let done = index >= boxRef._items.length;
                let value = !done ? boxRef._items[index++] : undefined;
                return {
                    done,
                    value
                }
            }
        }
    }
}

box.add('item1');
box.add('item2');
box.add('item3');


// -> if an object is iterable, it can be used in a for...of loop
for(let item of box){
    console.log(item);
}

// -> if an object is iterable, it can also be used with the spread operator
let itemsArray = [...box];
console.log(itemsArray);

// -> if an object is iterable, it can also be used with destructuring assignment
let [firstItem, secondItem] = box;
console.log(firstItem, secondItem);


let names = ['Alice', 'Bob', 'Charlie']; // array (iterable)

// -> arrays are iterable, so they can be used in a for...of loop
for(let name of names){
    console.log(name);
}

// -> arrays are iterable, so they can also be used with the spread operator
let namesArray = [...names];
console.log(namesArray);

// -> arrays are iterable, so they can also be used with destructuring assignment
let [firstName, secondName] = names;
console.log(firstName, secondName);