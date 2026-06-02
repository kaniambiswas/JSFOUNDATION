

let car = {
    make : "Toyota",
    model: "Camry",
    year : 2000,

    start: function(){
        return `${this.make} car got started in ${this.year}`;
    }
}
//console.log(car.start());


function Person(name,age){
    this.name = name;
    this.age = age;
}

let john = new Person("john doe",28);
//console.log(john.name);

function Animal(type){
    this.type = type;
}


Animal.prototype.speak = function(){
    return `${this.type} make a sound`;
}

Array.prototype.mainak = function(){
    return `Custom method ${this}`
}

let myArray = [1,2,3];
//console.log(myArray.mainak());


let myNewArray = [1,2,3,4,5,6];
//console.log(myNewArray.mainak());



class Vehicle {
    constructor(make,model){
        this.make = make;
        this.model = model;
    }

    start(){
        return `${this.model} is a car form ${this.make}`
    }
}

class Car extends Vehicle{
    drive(){
        return `${this.make}: This is an inheritance example`;
    }
}

let myCar = new Car("Toyota","Corolla");
//console.log(myCar.start());
//console.log(myCar.drive());

let vehOne =new Vehicle("Toyota","Corolla")
//console.log(vehOne.make);


//Encapsulation
class BankAccount{
    #balance = 0;

    deposite(amount){
        this.#balance += amount;
        return this.#balance;
    }

    getBalance(){
        return `$ ${this.#balance}`;
    }
}

let account = new BankAccount();
//console.log(account.getBalance());

//Abstraction
class CoffeMachine{
    start(){
        //call db
        //filter value
        return `starting the machine....`;
    }
    brewCoffee(){
        //complex calculation
        return `Brewing Coffee`;
    }

    pressStartButton(){
        let msgOne = this.start();
        let msgTwo = this.brewCoffee();
        return `${msgOne}+${msgTwo}`
    }
}

let myMachine = new CoffeMachine();
//console.log(myMachine.start());
//console.log(myMachine.brewCoffee());
//console.log(myMachine.pressStartButton());

//Polymorphism
class Bird{
    fly(){
        return `Flying...`;
    }
}

class Penguin extends Bird{
    fly(){
        return `Pengunns can't fly`;
    }
}

let bird = new Bird();
let penguin = new Penguin();
//console.log(bird.fly());
//console.log(penguin.fly());


//static method
class Calculator{
    static add(a,b){
        return a+b;
    }
}

//let miniCal = new Calculator()
//console.log(miniCal.add(2,3));

//console.log(Calculator.add(2,3));


//Getters and setter
class Employee{
    #salary;
    constructor(name,salary){
        if(salary < 0){
           throw new Error("Salary cannot be in negetive")
        }
        this.name = name;
        this.#salary = salary;
    }

    get salary(){
        return this._salary;
    }
    set salary(value){
        if(value < 0){
            console.error("Invalid salary");
            
        }else{
            this._salary = value;
        }
    }
}
let emp = new Employee("Alice",-50000)
console.log(emp.salary);
emp.salary = -60000;