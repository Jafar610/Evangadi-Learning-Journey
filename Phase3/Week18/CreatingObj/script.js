function Test(x, y){
    this.name = x,
    this.age = y,

    this.greet = function(){
        return "hello world"
    }
}

let studentOne = new Test("abebe", 22);
console.log(studentOne.greet());

const student = function (name, age){
    this.name = name,
    this.age = age,

    this.greating = ()=>{
        return "Hello student "
    }
}

let studOne = new student("Jafar", 24);
console.log(studOne.greating())

