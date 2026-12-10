function placeOrder(item,callback){
    console.log("placing an order");
    console.log("Order placed",item);
  
    callback();


    //normal way of call bsack
}
function CompleteOrderPrint(){
    console.log("normal function");

}

placeOrder("burger",CompleteOrderPrint);

//2nd way anoy of callback function 
placeOrder("burger",function(){
    console.log("Order is ready!,pick it up",);
})


//3rd way arrow function 

placeOrder("burger",()=> {
    console.log("Arrow function , i am also a function without argument");
});


//test("has title", async ({ page }) => {
 //   await page.goto('https://playwright.dev/');
  //  await expect(page).toHaveTitle(/Playwright/);
//});