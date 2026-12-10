// Import the test function from the Playwright Test package.
import test from "@playwright/test";
import dotenv from "dotenv";
dotenv.config({path:".env"});


// Create an asynchronous test case to verify the Create Lead functionality.
test(`Test to pass data through config file`, async ({ page }) => {

    // Navigate to the LeafTaps application URL.
    await page.goto(process.env.BASE_URL!);

    // Enter the username into the Username textbox.
    await page.getByRole("textbox", { name: "Username" }).fill(process.env.Leaftaps_Username!);

    // Enter the password into the Password textbox.
    await page.getByRole("textbox", { name: "Password" }).fill(process.env.Leaftaps_Password!);

    // Click the Login button to submit the login form.
    await page.getByRole("button", { name: "Login" }).click();

    // Pause the test execution for 5000 milliseconds (5 seconds).
    await page.waitForTimeout(5000);

});
