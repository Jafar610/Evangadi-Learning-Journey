const { myMultiplier: firstMultiplier } = require("./myFirst");
const { myMultiplier: secondMultiplier } = require("./mySecond");
const fs = require("fs");

const fromFirst = firstMultiplier(5);
const fromSecond = secondMultiplier(5);

console.log(fromFirst);
console.log(fromSecond);


//* 4a
const newResult = firstMultiplier(14);
const message1 = `The value of 14 when passed through the myMultiplier function is (${newResult}).`
fs.writeFileSync("result.txt", message1, "utf8");


//* 4b
const newResult2 = secondMultiplier(14);
const message2 = `\nThe value of 14 when passed through the myMultiplier function is (${newResult2}).`
fs.appendFileSync("result.txt", message2,"utf8");
