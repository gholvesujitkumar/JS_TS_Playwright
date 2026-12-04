const user={ 
    name:"sujit", // objects having properties as functions are called methods

    printName()
    {
        return this.name;
    }
};
console.log(user.printName());