function random(max){
    return Math.floor(Math.random() * max) + 1;
}
const result = random(10);
// console.log(result);


module.exports = {random}