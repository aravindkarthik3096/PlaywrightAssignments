// Import the test function from the Playwright Test package.
import test from "@playwright/test";
import fs from "fs";
import {parse} from "csv-parse/sync";
const csvData =fs.readFileSync("tests/Data/loginData.csv","utf-8")
const csvRecords:any = parse(csvData,{columns:true,skip_empty_lines:true});


for(let i=0;i<csvRecords.length;i++){
// Create an asynchronous test case to verify the Create Lead functionality.
test(`Test to verify leaftaps function ${i + 1}`, async ({ page }) => {

    // Navigate to the LeafTaps application URL.
    await page.goto(csvRecords[i].url);

    // Enter the username into the Username textbox.
    await page.getByRole("textbox", { name: "Username" }).fill(csvRecords[i].username);

    // Enter the password into the Password textbox.
    await page.getByRole("textbox", { name: "Password" }).fill(csvRecords[i].password);

    // Click the Login button to submit the login form.
    await page.getByRole("button", { name: "Login" }).click();

    // Pause the test execution for 5000 milliseconds (5 seconds).
    await page.waitForTimeout(5000);

});
}