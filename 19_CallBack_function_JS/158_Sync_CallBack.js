//synco function in callback 

let testResults = ["pass","fail","pass","skip"];

testResults.forEach(function(result,index){
    console.log("Test", index, result);
});

//"all done " prints Last beacuse foreach is synchronous -its finishes all 4 iteration first ,then moves on.

