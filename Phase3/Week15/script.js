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


// / const http = require("http");
// const fs = require("fs");
// const mimeType = require("mime-types");

// const server = http.createServer((req, res)=>{
//  let reqPath = req.url;
//  if(reqPath ==='/'){
//    reqPath = '/index.html';
//  }

//  let urlPath = "AppleWebsite" + reqPath;
//  console.log(urlPath);

//   const type = mimeType.lookup(reqPath);

//   fs.readFile(`${urlPath}`, (err, data)=>{
//      if(err){
//       res.write('<h1>Page Not Found</h1>');
//       res.end();
//      }
//      else{
//         res.writeHead(200, {'content-type': type});
//         res.write(data);
//         res.end();
//      }
//   })
// });

// server.listen(4412, (err)=>{
//   if(err){
//     console.log(err);
//   }
//   console.log("Your server is running.");
// })


import express from "express"



const server = express();
server.use(express.static("../AppleWebsite"));





server.listen(5656, (err)=>{
  if(err) throw err;
  console.log("Your server is running on port 5656");
});