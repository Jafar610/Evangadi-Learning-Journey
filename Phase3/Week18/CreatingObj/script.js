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

    introduce() {
    console.log(`Hi, I'm ${this.name} and I'm ${this.age} years old.`);
  }

}

const abe = new Person("Abebe", 22)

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
student1.introduce();
student1.study();



// todo: constructor function in normal JS.

function AllPerson(name, age){
    this.name = name,
    this.age = age

    this.greating = function(){
        console.log("Hello there")
    }
}

const Jafar = new AllPerson("Jafar", 24)
const Getch = new AllPerson("Getch", 40)
const End = new AllPerson("Endinia", 20)