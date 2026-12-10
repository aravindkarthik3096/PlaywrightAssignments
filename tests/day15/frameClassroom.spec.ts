import {chromium,expect, test} from "@playwright/test";
test("Clasroom activity to test Frames ",async()=>{

let browser = await chromium.launch({
        headless: false,
        args: ["--start-maximized"], 
    });
let context = await browser.newContext();
let page = await context.newPage();
await page.goto("https://www.w3schools.com/js/tryit.asp?filename=tryjs_confirm");
await page.waitForTimeout(5000);

const outerFrame =  page.frameLocator("[id='iframeResult']");
const tryITButton =  outerFrame.getByRole("button",{name:"Try it"});
await tryITButton.click();
await page.waitForTimeout(10000);

let popUpMessage =  outerFrame.locator("//button[text()='Try it']//following-sibling::p");
console.log("Message : " + await popUpMessage.innerText());
await page.waitForTimeout(10000);
await browser.close();






})