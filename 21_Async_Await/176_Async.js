async function testAPI(){
    try{
        let results=await Promise.reject("503 service unavailble ");
        console.log('Results',results);
    }catch(error){
        console.log('Error',error);
    }finally{
        console.log("Clean Up !");
    }
    
}
testAPI();
