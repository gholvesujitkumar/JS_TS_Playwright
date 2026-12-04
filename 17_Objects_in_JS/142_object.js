let a1={
    name:"John",
    age:30,
    city:"New York"
};

let a={status:"pass"};
console.log(a1.name); // John
console.log(a1.age); // 30
console.log(a["status"]); // pass

//keys are case sensitive
console.log(a1.Name); // undefined
console.log(a1["name"]); // John

let a3={status:"pass",status:"fail"};
console.log(a3.status); // fail
console.log(a3["status"]); // fail