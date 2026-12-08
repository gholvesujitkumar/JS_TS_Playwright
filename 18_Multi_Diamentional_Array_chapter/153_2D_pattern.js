let grid=[
    [10,20,30],
    [40,50,60],
    [70,80,90]
];

console.log(grid);
console.log(grid[0][0]); // 10
grid[0][0]=100;
console.log(grid[0][0]); // 100

console.log(grid.length); // 3 --> row count it will give the number of rows in the 2d array

console.log(grid[0].length); // 3 --> column count it will give the number of columns in the 2d array