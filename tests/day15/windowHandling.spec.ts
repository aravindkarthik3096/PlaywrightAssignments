import {chromium,expect, test} from "@playwright/test";
test("Clasroom activity for Window Handling ",async()=>{

let browser = await chromium.launch({
        headless: false,
        args: ["--start-maximized"], 
    });
let context = await browser.newContext();
let page = await context.newPage();
await page.goto("https://www.leafground.com/window.xhtml");
await page.waitForTimeout(10000);

const newPagePromise = context.waitForEvent("page");
await page.locator("//span[text()='Open']").click();
const newPage = await newPagePromise;
await newPage.waitForLoadState();

await newPage.getByRole("textbox",{name: "E-mail Address"}).fill("aravindkarthik3010@gmail.com");

await newPage.getByRole("textbox",{name: "Message"}).fill("Practice window handling concepts");
await page.waitForTimeout(5000);

// await page.locator("//span[text()='Send']").click();
// await page.waitForTimeout(10000);


})