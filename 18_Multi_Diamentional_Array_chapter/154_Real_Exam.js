let testMatrix=[
    ["login","pass",200],
    ["logout","fail",500],
    ["signup","pass",200]
];
for(let i=0;i<testMatrix.length;i++){
    for(let j=0;j<testMatrix[i].length;j++){
        process.stdout.write(testMatrix[i][j]+" ");
    }
    console.log("\n");
}