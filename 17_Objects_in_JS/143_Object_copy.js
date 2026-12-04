//object copy 
let a={status:"pass"};
let b=a; //copying the reference of a to b
b.status="fail"; //changing the value of b will also change the value of a because both a and b are pointing to the same object in memory
console.log(a.status); // fail
console.log(b.status); // fail
console.log(a===b); // true
