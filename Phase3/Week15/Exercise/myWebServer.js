const http = require("http");
const { random } = require("./randomNumber.js");
const fs = require("fs");
const mimeType = require("mime-types");
const express = require("express");

// const server = http.createServer((req, res) => {
//   // const result = random(10)
//   // res.end(`${result}`);
//   let reqPath = req.url;
//   if (reqPath === "/") {
//     reqPath = "/index.html";
//   }

//   let filePath = "./static/apple-html-css-replica" + reqPath;

//   fs.readFile(`${filePath}`, (err, data) => {
//     if (err) {
//       res.write("<h1>Page Not Found</h1>");
//       res.end();
//     } else {
//       res.writeHead(200, { "content-type": mimeType.lookup(reqPath) });
//       res.write(data);
//       res.end();
//     }
//   });
// });

const server = express();
// server.use(express.static("./static/apple-html-css-replica"))

server.get('/', (req, res)=>{
  // const result = random(10)
  // res.end(`${result}`);
  // res.write("<h1>Hello world.</h1>")

});

server.get('/about', (req, res)=>{
  res.end("<h1>Welcome to about page.</h1>")
});

server.get('/contact', (req, res)=>{
  res.end("<h1>Welcome to contact page.</h1>")
})



server.listen(1234, (err) => {
  if (err) throw err;
  console.log("Server running");
});
