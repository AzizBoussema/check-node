
// const http = require("http")
// http.createServer((req, res)) => {
//     res.end('<h1>Hello Node!!!!<h1>\n')
// }).listen(3000)

// appel de helloword
const helloword = require('./hello-world')

// generer un mot de pass
const pg = require('./password-generator')

// cree et lire un fichier
const readWrite = require('./readWrite')

const http = require("http");
http.createServer((req, res) => {
    res.writeHead(200, { "Content-Type": "text/html" });
    res.end("<h1>Hello Node !!!!</h1>\n");
}).listen(3000);

console.log("Server running at http://localhost:3000/");
