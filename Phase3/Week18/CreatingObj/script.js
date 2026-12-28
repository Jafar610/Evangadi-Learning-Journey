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
student.prototype.getName = function(){
    return studOne.name;
}
console.log(studOne)


// todo: ES6 creating an object.

class Person{
    constructor(name, age){
        this.name = name,
        this.age = age
    }

    greeting(){return "Hello there."}
}

const abe = new Person("Abebe", 22)
console.log(abe.greeting());

class Student extends Person {
  constructor(name, age, course) {
    super(name, age);
    this.course = course;
  }

  study() {
    console.log(`${this.name} is studying ${this.course}.`);
  }
}

const student1 = new Student("Abebe", 21, "Computer Science");
console.log(student1)
student1.study();