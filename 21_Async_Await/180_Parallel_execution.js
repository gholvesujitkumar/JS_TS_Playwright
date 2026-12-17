function apiCall(name) {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(`${name}: 200 OK`);
        }, 1000);
    });
}

async function parallelTest(){
    
    console.log("this is the starting of the test ");
    let start= Date.now();

  let [r1,r2,r3]= await Promise.all([

        apiCall("Auth Services"),
        apiCall("User Services"),
        apiCall("Payment Services")
    ]);

    console.log(r1);
    console.log(r2);
    console.log(r3);

    console.log("Time:~" + (Date.now() - start) + "ms" );
}

parallelTest();
