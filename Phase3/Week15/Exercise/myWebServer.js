const http = require("http");
const {random} = require("./randomNumber.js");

const server = http.createServer((req, res)=>{
    const result = random(10)
    res.end(`${result}`);
});


server.listen(1234, (err)=>{
    if(err) throw err;
    console.log("Server running")
})