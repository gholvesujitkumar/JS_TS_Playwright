//function arrow
function greet(name){
    return `Hello ${name}`;
}
const greet1 = greet("David");
console.log(greet1); // Hello David

const greet2 = (name) => {
    return `Hello ${name}`;
}
const greet3 = greet2("Eve");
console.log(greet3); // Hello Eve