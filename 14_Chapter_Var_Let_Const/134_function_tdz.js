// function hoisting with let
let a="pramod";
//
if(true){
    console.log(a); // ReferenceError: Cannot access 'a' before initialization
    let a="TheTestingAcademy";
    console.log(a); // TheTestingAcademy
}