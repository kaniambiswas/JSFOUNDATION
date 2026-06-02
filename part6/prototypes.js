let computer ={cpu: 12}
let lenevo = {
    screen: "hd",
    __proto__: computer
};
let tomHardware = {};

//console.log(`lenovo`,lenevo.__proto__);


let genericCar = {tyres : 4}
let tesla = {
    driver : "AI"
}

Object.setPrototypeOf(tesla,genericCar);

console.log(`tesla`,Object.getPrototypeOf(tesla));
