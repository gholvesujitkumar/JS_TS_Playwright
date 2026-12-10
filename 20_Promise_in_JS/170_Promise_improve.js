function openBrowser(){
    return new Promise(function(resolve){
        resolve("Browser has been opened");
    });
}

function goToLink(){
    return new Promise(function(resolve){
        resolve("Login page has been opened");
    });
}

function enterCredentials(){
    return new Promise(function(resolve){
        resolve("Credentials have been entered");
    });
}

function clickLoginButton(){
    return new Promise(function(resolve){
        resolve("Login button has been clicked");
    });
}

openBrowser()
    .then(function(message){
        console.log(message);
        return goToLink();
    })
    .then(function(message){
        console.log(message);
        return enterCredentials();
    })
    .then(function(message){
        console.log(message);
        return clickLoginButton();
    })
    .then(function(message){
        console.log(message);
        console.log("Login flow completed");
    })
    .catch(function(error){
        console.log("Login flow failed:", error);
    })
    .finally(function(){
        console.log("Browser session closed");
    });