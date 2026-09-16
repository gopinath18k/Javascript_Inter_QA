let user1 = {
    name:"Virat",
    age:"28",
    location:"Delhi",
    login(){
        console.log("hi",this.name)
        console.log("User1 Logged In")
    },
    logout(){
        console.log("User1 Logged Out")
    }

}

user1.login();



class User{
    static numberOfUsers=0;
    constructor(name,age,location){
        this.name=name;
        this.age=age;
        this.location=location;
        User.numberOfUsers++;
    }
    login(){
        console.log("Hello",this.name)
        console.log("UserOne Logged In")
    }
    logout(){
        console.log("Hi",this.name)
        console.log("UserOne Logged Out")
    }
    static getNumberOfUsers(){
        console.log("Total Number Of User",User.numberOfUsers++)
    }
}

class Paiduser extends User{
    constructor(name,age,location){
        super(name,age,location);
        this.storage=100;
    }
    message(){
        console.log("You Have 100GB Storage Free",this.storage)
    }
    login(){
        console.log("Hello",this.name)
        console.log("Paid User Logged In")
        return this;
    }
}

let UserOne = new User("Virat",28,"Delhi");
let UserTwo = new User("VK",22,"Goa");
let UserThree = new Paiduser("Rohit",30,"Mumbai");

User.getNumberOfUsers();
console.log(UserTwo.name);
UserOne.login();
UserThree.login().message();
