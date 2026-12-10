import test from "@playwright/test";

//Execute only the positive flow
//only
//skip
//fail
//fixme
//describe


test.describe("Test for login functionality", ()=>{


test.describe.configure({mode:"serial"});    

test("Test to verify login with valid credentials", async({page})=>{
    // Navigate to the LeafTaps application URL.
    await page.goto('https://leaftaps.com/opentaps/control/main');


     await page.locator("//label[text()='Username']/following-sibling::input").fill("Demosalesmanager")

    // Enter the password into the Password textbox.
    await page.getByRole("textbox", { name: "Password" }).fill("crmsfa");

    // Enter the password using the label-based locator as an alternative approach.
    // await page.getByLabel("Password").fill("crmsfa");

    // Click the Login button.
    await page.getByRole("button", { name: "Login" }).click();
})

test("Test to verify login with invalid credentials", async({page})=>{

    test.slow();

    // Navigate to the LeafTaps application URL.
    await page.goto('https://leaftaps.com/opentaps/control/main');


     await page.locator("//label[text()='Username']/following-sibling::input").fill("Demo")

    // Enter the password into the Password textbox.
    await page.getByRole("textbox", { name: "Password" }).fill("crmsfa");

    // Enter the password using the label-based locator as an alternative approach.
    // await page.getByLabel("Password").fill("crmsfa");

    // Click the Login button.
    await page.getByRole("button", { name: "Login" }).click();
})


test("Test to verify login without credentials", async({page})=>{
    // Navigate to the LeafTaps application URL.
    await page.goto('https://leaftaps.com/opentaps/control/main');


     await page.locator("//label[text()='Username']/following-sibling::input").fill("")

    // Enter the password into the Password textbox.
    await page.getByRole("textbox", { name: "Password" }).fill("");

    // Enter the password using the label-based locator as an alternative approach.
    // await page.getByLabel("Password").fill("crmsfa");

    // Click the Login button.
    await page.getByRole("button", { name: "Login" }).click();
})

})