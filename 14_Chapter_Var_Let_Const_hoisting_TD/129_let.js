// VARIABLE - Block Scoped

let a = 10;
console.log(a); // 10

function printHello() {
    console.log("Hello TheTestingAcademy");

    console.log(a); // 10

    if (true) {
        let a = 30;
        console.log(a); // 30
    }

    console.log(a); // 10
}

printHello();