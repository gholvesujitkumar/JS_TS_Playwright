// variable actually a traitor/cheater
//let is a sensitive variable 
// and const is a constant variable

// VARIABLE - Fn Scoped

var a = 10;
console.log(a); // 10

function printHello() {
    console.log("Hello TheTestingAcademy");
     
    var a=20;
    
    console.log(a);

    if (true) {
        var a = 30;
        console.log(a);
    }

    console.log(a);
}

printHello();

