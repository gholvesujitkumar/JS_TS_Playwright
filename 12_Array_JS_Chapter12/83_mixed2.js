let mixed=[10,null,"hello",true,undefined,{name:"John"},[1,2,3]]
console.log(mixed.length); // 7
console.log(mixed[0]); // 10
console.log(mixed[1]); // null
console.log(mixed[2]); // hello
console.log(mixed[3]); // true
console.log(mixed[4]); // undefined
console.log(mixed[5]); // { name: 'John' }
console.log(mixed[6]); // [ 1, 2, 3 ]

console.log(typeof mixed[6]); // object
console.log(mixed[6][0]); // 1
console.log(mixed[6][1]); // 2
console.log(mixed[6][2]); // 3