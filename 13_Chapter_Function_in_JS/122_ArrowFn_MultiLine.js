// Arrow multiple line code 
const add = (a, b) => {
    const sum = a + b;
    return sum;
}
console.log(add(3, 4)); // 7


const getResult=(score)=>{
    if(score>=50) return "Pass";
    else return "Fail";
}
console.log(getResult(60)); // Pass
console.log(getResult(40)); // Fail