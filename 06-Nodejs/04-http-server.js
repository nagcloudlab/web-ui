


const http = require('http');
const fs = require('fs');

const httpServer = http.createServer(); // EventEmitter instance

// Handling incoming HTTP requests
httpServer.on('request', (req, res) => {
    console.log(`Incoming request: ${req.method} ${req.url}`);
    if (req.url === '/node') {
        const file="./files/node.pdf";
        const fileReadStream = fs.createReadStream(file);
        const responseStream = res;
        fileReadStream.pipe(responseStream); // streaming IO
    }
});

httpServer.listen(3000, () => {
    console.log('Server is listening on port 3000');
});




