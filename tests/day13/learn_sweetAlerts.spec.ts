import {chromium,expect, test} from "@playwright/test";
test("Test to practice sweet alerts",async()=>{

let browser = await chromium.launch({
        headless: false,
        args: ["--start-maximized"], 
    });
let context = await browser.newContext();
let page = await context.newPage();
await page.goto("https://leafground.com/alert.xhtml");

await page.waitForTimeout(5000);


//Sweet Alert Simple dialog
page.locator("//h5[text()='Sweet Alert (Simple Dialog)']//following::span[2]").click();
await page.waitForTimeout(5000);
let sweetAlertMessage = await page.locator("//h5[text()='Sweet Alert (Simple Dialog)']//following::p[1]");
console.log("Sweet Alert message is : "+await sweetAlertMessage.innerText()); 

await page.waitForTimeout(3000);
let dismissButton = page.locator("//span[text()='Dismiss']");
await dismissButton.click();
// await page.locator("(//a[(@aria-label='Close') and (@role='button')] )[1]/span[1]").click();


//Modal Dialog

await page.waitForTimeout(5000);
let modalDialogButton = page.locator("//h5[text()='Sweet Modal Dialog']//following::span[2]");
await expect(modalDialogButton).toBeVisible();
await modalDialogButton.click();

let modalDialogSweetAlertMessage =  page.locator("//h5[text()='Sweet Modal Dialog']//following::p[1]");
console.log("Sweet Alert message is : "+await modalDialogSweetAlertMessage.innerText()); 

await page.waitForTimeout(3000);
let closeButton = page.locator("(//a[(@aria-label='Close') and (@role='button')] )[2]/span[1]");
await closeButton.click();
await page.waitForTimeout(10000);


});
