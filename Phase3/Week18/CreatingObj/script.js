function Test(x, y){
    this.name = x,
    this.age = y,

    this.greet = function(){
        return "hello world"
    }
}

let studentOne = new Test("abebe", 22);
console.log(studentOne.greet())