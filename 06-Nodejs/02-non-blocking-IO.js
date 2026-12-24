// single-threaded process

console.log(process.pid);

const fs = require('fs/promises');

async function printFile(label, path) {
    try {
        const data = await fs.readFile(path, 'utf8'); // pauses this function only, not the process
        console.log(`${label} Data:`);
        console.log(data);
    } catch (err) {
        console.error(`Error reading ${label}:`, err.message);
    }
}

// step-1 : read file1.txt
printFile("File 1", './file1.txt');

// step-2 : read file2.txt
printFile("File 2", './file2.txt');

// step-3 :
console.log("Do Something Else");
