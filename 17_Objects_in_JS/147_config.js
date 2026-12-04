let config={};
config.browser="chrome";
config.timeout=3000;
config.timeout=5000; //latest

console.log(config.browser); // chrome
console.log(config.timeout); // 5000

console.log(config); // { browser: 'chrome', timeout: 5000 }
delete config.timeout; // deleting the property timeout from config object