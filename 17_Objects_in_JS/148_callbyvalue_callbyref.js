//primitive data type--> call by values
//primitive, numbers,string, boolean,null,undefined,symbol
let a=5;
let b=a; // b gets the value of a, not a reference to a
b=10;
console.log(a); // 5
console.log(b); // 10
a=20;
console.log(a); // 20
console.log(b); // 10

console.log("-------------------");

// objects-the reference of the object is passed to the variable, not the value of the object
//reference--> objects, arrays, functions
let obj1={value: 5};
let obj2=obj1; // obj2 gets a reference to the same object as obj1
obj2.value=10;
console.log(obj1.value); // 10
console.log(obj2.value); // 10