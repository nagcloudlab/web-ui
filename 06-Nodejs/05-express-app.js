
const express = require('express');
const fs = require('fs');
const app = express();

app.use(function(req, res, next) {
    // Auth...
    console.log('Auth...');
    let authorized = false; // Example authorization logic
    if (!authorized) {
        res.status(403).send('Forbidden');
        return;
    }
    next();
});

app.get('/node', (req, res) => {
    const file = "./files/node.pdf";
    const fileReadStream = fs.createReadStream(file);
    fileReadStream.pipe(res);
});

app.listen(3000, () => {
    console.log('Server is listening on port 3000');
});