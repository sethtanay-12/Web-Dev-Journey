// JS objects have a special property called Prototypes which is itself is an object and consists of its own methods and properties

// objects automatically inherits these properties and methods


const employee = {
    calcTax () {
        console.log("Tax rate is 10%");
    },
};

const newemployee = {
    salary: 50000,
};


newemployee.__proto__ = employee; //this will set a prototype for new employee which can now use the functions and mothods of the employee object

// if we have the same method or function in the child object as of the parent object, always the child object method have the dominance in the end

const newemployee2 = {
    salary: 600000,
    calcTax() {
        console.log("Tax rate is 20%");
    },
};


newemployee2.__proto__ = employee; // since they both have the same emthod the object method will hev the dominance in this case

// Class - Class is a program code template for creating object
// if we want to create the same object for many entities in bulk so we use classes


class ToyotaCar{
    start(){
        console.log("Start");
    }

    stop(){
        console.log("Stop");
    }

    setBrand(brand){
        this.brand = brand;// this keywords refers to the object of that particular funtion
    }
}

let fortuner = new ToyotaCar; // now fortuner is the new car object for the company toyota
fortuner.start();
fortuner.setBrand(fortuner);

// Constructor- automatically invoked if not in the calss, and is used to initialize the object

class ToyotaCar{

    constructor() {
        console.log("HELLO"); // making the object will invoke this constructor always
    }
    start(){
        console.log("Start");
    }

    stop(){
        console.log("Stop");
    }

    setBrand(brand){
        this.brand = brand;// this keywords refers to the object of that particular funtion
    }
}


// Inheritance- passing down properties & methods from parent class to child classes

class Parent {
    hello (){
        console.log("hello");
    }
}

class child extends Parent { //hello function will be inherited to the child automatically

}


let obj = new child(); 

// if parent class has the same funtion or method as of the child and the child redefines the funtion the child class funtion will be in dominance


class person {
    constructor(name){
        this.species = "Homo sapiens";
        this.name = name;
    }

    eat(){
        console.log("eat");
    }
}

class engineer extends person{
    constructor(branch){
        super(); // we use super keyword to call the parent constructor first otherwise it will give error 0
        this.branch = branch;
    }
    work(){
        super.eat(); // will first call the parent fucntion for eat then continue with the child class funtion of work
        console.log("solve problems, build something");
    }
}

let engobj = new engineer("chemical engg");

class engineer extends person{
    constructor(name, branch){
        super(name); // the name will be given to the name variable in the parent
        this.branch = branch;
    }
    work(){
        super.eat(); // will first call the parent fucntion for eat then continue with the child class funtion of work
        console.log("solve problems, build something");
    }
}

let engobj2 = new engineer("Kapil", "chemical engg");