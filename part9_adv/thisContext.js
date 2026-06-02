const person = {
    name : "Mainak",
    greet(){
        console.log(`Hi, I am ${this.name}`);
    },
}

person.greet();

const greetFunction = person.greet;
greetFunction();

const boundGreat = person.greet.bind({name: "SRK"});
boundGreat();

//bind , call and apply