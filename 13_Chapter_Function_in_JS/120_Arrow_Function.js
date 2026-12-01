const printMessage = (message) => `Hello, ${message}`;
console.log(printMessage("Alice")); // Hello, Alice

function greet(name) {
    return `Hello, ${name}`;
}
const greet2=(name) => `Hello, ${name}`;
console.log(greet("Bob")); // Hello, Bob
console.log(greet2("Charlie")); // Hello, Charlie