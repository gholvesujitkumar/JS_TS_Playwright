// function hoisting 
function getUserStatus() {
    console.log(status_code);
    var status_code = 200;
    console.log(status_code); // 200
}
getUserStatus();