// Number ->
let balance = 120
let anotherBalance = new Number(120)

//console.log(balance);
//console.log(anotherBalance.valueOf());


//console.log(typeof balance);
//console.log(typeof(anotherBalance));

//boolean -->
let isActive = true
let isReallyActive = new Boolean(true);

//let and  undefined -->
let firstName = null
let lastName = undefined
console.log(firstName);


//String ->
let myString = "hello"
let myStringone = 'Hola'
let userName = 'Mainak'

let oldGreet = myString + 'Mainak'
console.log(oldGreet)
let greetMessage = `Hello ${userName} !`;
let demoOne = `value is ${2 * 2}`;
console.log(demoOne);

console.log(greetMessage);



//symbol -->
let sm1 = Symbol("Mainak");
let sm2 = Symbol();

console.log(sm1);

console.log(sm1 == sm2)