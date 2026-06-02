//chai aur code youtube
function SetUserName(userName){
    //comollex Db calls
    this.userName = userName;
    console.log("called")
}

function createUser(userName,email,password){
    SetUserName.call(this,userName);

    this.email = email;
    this.password = password;
}

const chai = new createUser("chai","chai@fb.com","123");
console.log(chai);