import {chromium,expect, test} from "@playwright/test";
test("Clasroom activity to test Frames ",async()=>{

let browser = await chromium.launch({
        headless: false,
        args: ["--start-maximized"], 
    });
let context = await browser.newContext();
let page = await context.newPage();
await page.goto("https://www.leafground.com/frame.xhtml");
await page.waitForTimeout(5000);

const outerFrame =  page.frameLocator("[src='page.xhtml']");
const innerFrame =  outerFrame.frameLocator("[src='framebutton.xhtml']");
const clickMeButton =  innerFrame.getByRole("button",{name:"Click Me"});
await clickMeButton.click();
await page.waitForTimeout(10000);

});