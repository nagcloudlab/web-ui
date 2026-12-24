

// single-threaded process

console.log(process.pid);


// step-1 : read file1.txt
const fs=require('fs');
const file1Data = fs.readFileSync('./file1.txt', 'utf8'); // 4s
console.log("File 1 Data:");
console.log(file1Data);

// step-2 : read file2.txt
const file2Data = fs.readFileSync('./file2.txt', 'utf8'); // 6s
console.log("File 2 Data:");
console.log(file2Data);

// step-3 :
console.log("Do Something Else");