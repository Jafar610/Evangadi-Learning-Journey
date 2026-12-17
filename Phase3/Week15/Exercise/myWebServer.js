const http = require("http");
const { random } = require("./randomNumber.js");
const fs = require("fs");
const mimeType = require("mime-types");
const express = require("express");

// const app = http.createServer((req, res) => {
//   console.log(req.url);
//   let reqPath = req.url;
//   if(reqPath === '/'){
//     reqPath = '/index.html'
//   }

//   let filePath = "./static/apple-html-css-replica" + reqPath;

//   fs.readFile(`${filePath}`,(err, data)=>{
//     if(err){
//       res.writeHead(404, {"content-type":"text/html"});
//       res.write("<h1>Page Not Found</h1>");
//       res.end();
//     }
//     else{
//       res.writeHead(200,{"content-type": mimeType.lookup(reqPath)});
//       res.write(data);
//       res.end();
//     }
//   })

// });



const app = express();
app.use(express.static("./static/apple-html-css-replica"))

// app.get('/', (req, res)=>{
//   let rand = random(100);
//   res.end(`<h1>The random number is ${rand}</h1>`);
// });





app.listen(1234, (err) => {
  if (err) throw err;
  console.log("Server running");
});
