// Real QA Scenario :E2E Login flow app.vwo.com

function openBrowser(callback){
    console.log("opening the browser");
    setTimeout(function (){
        console.log("step 1 : Browser is started ...");
        callback();
     }, 500);
}

function goToLoginPage(callback){
    setTimeout(function () {
        console.log("Step 2 : Login Page Loaded");
        callback();
    }, 500);
}

function enterCredentials(callback){
    setTimeout(function () {
        console.log("Step 3 : Credentials entered");
        callback();
    }, 500);
}

function clickLoginButton(callback){
    setTimeout(function (){
        console.log("Step 4: Login in button clicked");
        callback();
    }, 500);
}


//THIS IS CALLBACK HELL

openBrowser(function (){
    goToLoginPage(function(){
        enterCredentials(function(){
            clickLoginButton(function(){
                console.log("Test is completed");
            })
        })
    })
})
