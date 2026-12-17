// retry pattern with async/await-->Real QA 
// one simulated api succeseds after two failuers;
//another exhuasts its retries

function  createFlakyAPIs(successAttempt){

    let attempt=0;

    return function(){
           attempt++;

           if(attempt < successAttempt) {
            return Promise.reject("Attempt" + attempt + ":failed");
           }
           return Promise.resolve("Attempt" + attempt + ":success");

    };

}
async function retryTesting() {

   let s = await createFlakyAPIs(1);

   console.log(s());
}

retryTesting();
retryTesting();