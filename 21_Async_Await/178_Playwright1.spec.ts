async function getExample(){
  return "pass";
}


import {test} from '@playwright/test';
test ("user say hello", async({page}) => {

  let t= await page.goto("");
  let c=  await getExample();

});