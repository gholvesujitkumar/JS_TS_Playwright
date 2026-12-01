// immeditately invoked function expression (IIFE)
(function() {
    console.log("This is an IIFE");
})();

// IIFE with parameters
(function(name) {
    console.log(`Hello, ${name}`);
})("Alice");