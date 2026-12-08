// We will have arrays functions in this file. We will learn about the functions of arrays in this file.
let scores=[
    [85, 90, 78], //student 0 scores-->253
    [92, 88, 95], //student 1 scores-->275
    [76, 84, 89]  //student 2 scores-->249
];
  //matrix having rows and cloumn always same

  let rowsSum=scores.map(row=>row.reduce((a,b) =>a+b));
  console.log(rowsSum);

  let rowSub=scores.map(row=>row.reduce((a,b)=>a-b));
  console.log(rowSub);

  let rowsMul=scores.map(row=>row.reduce((a,b)=>a*b));
  console.log(rowsMul);
