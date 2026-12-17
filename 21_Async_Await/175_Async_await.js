//An Async function always return the promise
//Await reads the resolved values inside another async function 


function apiRequest(){
    return new Promise(function (resolve) {
        resolve({status :200});
    });
}

async function runapiRequest(){
    let response=await apiRequest();
    console.log("API Status:",response.status);
}

runapiRequest();