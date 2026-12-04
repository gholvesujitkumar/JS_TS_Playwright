// objects having properties as functions are called methods 
const user={
    name: "Alice",
    age: 30,
    greet: function() {
        console.log(`Hello, my name is ${this.name}`);
    }
};

const user2={ 
    name:"sujit",
    printName(){
        return this.name;
    }
};

user.greet();
console.log(user2.printName());