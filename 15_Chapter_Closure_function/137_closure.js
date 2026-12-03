function startBrowser(){
    let name="edge";

    function installBrowser(){
        console.log(`installing ${name} browser`);
    }
    return installBrowser;
}

const runTC=startBrowser();
runTC(); // installing edge browser