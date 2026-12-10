import  { test,chromium } from "@playwright/test"; 
import path from "path";

test("test to practice file download",async({})=>{

let browser = await chromium.launch({
        headless: false,
        args: ["--start-maximized"], 
    });
let context = await browser.newContext();s
let page = await context.newPage();
await page.goto("https://demoqa.com/upload-download");
await page.waitForTimeout(5000);

const fileDownloadPromise = page.waitForEvent("download");
let downloadFileBtn = page.getByRole("button",{name: "Download"});
await downloadFileBtn.click();
const fileDown = await fileDownloadPromise;

// fileDown.saveAs(path.join(__dirname,'Download/${fileDown.suggestedFilename()}'));
fileDown.saveAs(path.join(__dirname,"Download/DownloadedFile.png"));
await page.waitForTimeout(5000);

})
