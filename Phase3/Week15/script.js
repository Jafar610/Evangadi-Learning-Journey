// function x(){
//   console.log("Developer A");
// }
// x();

// function x(){
//   console.log("Developer B")
// }
// x();

// * solution 1: object wrapping

// var obj1 = {
//   x(){
//     console.log("dev 1");
//   }
// }

// var obj1 = {
//   x(){
//     console.log("dev2")
//   }
// }

// obj1.x();
// obj1.x();

// * solution 2: wrapping {}

// {
//   function x() {
//     console.log("Developer A");
//   }
//   x();
// }

// {
//   function x() {
//     console.log("Developer B");
//   }
//   x();
// }

// * sol 3:  IIFE

// (function () {
//   function x() {
//     console.log("Developer A");
//   }
//   x();
  
// })();




// (function () {

//   function x() {
//     console.log("Developer B");
//   }
//   x();

// })();




// const fs = require("fs"); // commonjs
import fs from "fs";
import os from "os";
import http from "http";
import mime from "mime-types"
import path from "path"


// fs.readFile('./hello.txt','utf-8',(err, data)=>{
//   if(err) throw err;
//   console.log(data);
// })

// console.log(os.freemem())
// console.log(os.platform())

// const server = http.createServer((req, res)=>{

//  const fileName = req.url === '/' ? 'index.html' : req.url;
//   const filePath = path.join(import.meta.dirname, '../AppleWebsite', fileName);

//   // 2. Read and send the file
//   fs.readFile(filePath, (err, data) => {
//     if (err) {
//       // Always reply, even if the file is missing!
//       res.writeHead(404);
//       res.end('File not found');
//       return;
//     }

//     res.writeHead(200, { 'Content-Type': mime.lookup(filePath) || 'text/plain' });
//     res.end(data);
//   });
// });


// server.listen(5000, (err)=>{
//   if(err) throw err;
//   console.log("Server running")
// })


import express from "express"



const server = express();
server.use(express.static("../AppleWebsite"));





server.listen(5656, (err)=>{
  if(err) throw err;
  console.log("Your server is running on port 5656");
});