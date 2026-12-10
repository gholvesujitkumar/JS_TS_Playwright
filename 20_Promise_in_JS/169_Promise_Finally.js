 // promise finally example
 //every thing will be later

 let apiCall=new Promise(function(resolve,reject){
    resolve ({status: 200});

    //reject error

 })

    apiCall.then(function(data){
    console.log(data);
 }).catch(function (error){
    console.log(error);
 }).finally(function(){
    //always executed 
    console.log("i will be always executed anyhow!");
 });

 