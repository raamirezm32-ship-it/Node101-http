// write your code here
const http = require('http');

const server = http.createServer(function (req, res) {
    console.log('Request recieved '+ req.method + 'request for: ' + req.url);

    res.writeHead(200, {"content-type":"text/plain"});

    res.end("Hello World");});

    server.listen(8080, 'localhost', null, function () {
        console.log( 'Server is listening on localhost:8080')
    });