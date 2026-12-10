import  { test,chromium } from "@playwright/test"; 
import path from "path";

test("test to practice file upload using input tag",async({})=>{

let browser = await chromium.launch({
        headless: false,
        args: ["--start-maximized"], 
    });
let context = await browser.newContext();
let page = await context.newPage();
await page.goto("https://demoqa.com/upload-download");
await page.waitForTimeout(5000);

let chooseFileBtn = page.getByRole("button",{name: "Choose File"});
// chooseFileBtn.setInputFiles(path.join(__dirname,"../DataUpload/BCS-Agile.PNG"));
chooseFileBtn.setInputFiles(path.join(__dirname,"../DataUpload/desertWallpaper.jpg"));

await page.waitForTimeout(5000);

})
