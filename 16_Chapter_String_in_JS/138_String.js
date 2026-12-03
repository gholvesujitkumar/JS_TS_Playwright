
let url="https://www.thetestingacademy.com";
let status='pass';
let message=`test completed in ${300}ms`;

console.log(message); // test completed in 300ms

//single quote
let singleQuote='test completed in 300ms';
console.log(singleQuote); // test completed in 300ms

//double quote
let doubleQuote="test completed in 300ms";
console.log(doubleQuote); // test completed in 300ms

//template literal
let templateLiteral=`test completed in ${300}ms`;
console.log(templateLiteral); // test completed in 300ms

//multi line string
let report='Test : login\nStatus : pass\nTime : 300ms';
console.log(report); 
// Test : login
// Status : pass
// Time : 300ms


//single line string
console.log('Test : login\nStatus : pass\nTime : 300ms');
console.log(String(true)); // Test : login

console.log(String(true)); // Test : login
console.log(String(null)); //"null"

console.log(String ([1,2,3])); // "1,2,3"



