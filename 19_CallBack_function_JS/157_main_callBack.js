function test(item, callMeWhenDone){
    console.log("hi start the testcase",item);
    callMeWhenDone();
}

test("verify the login page is working ",async (page) => {});