import { test, expect } from "@playwright/test"
test("SauceDemo", async ({ page }) => {
    const product = page.locator(".inventory_item");
    await page.goto("https://www.saucedemo.com/");
    await page.getByRole("textbox").nth(0).fill("standard_user");
    await page.getByRole("textbox", { name: "password" }).pressSequentially("secret_sauce");
    await page.getByRole("button").click();
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
    const title = await page.getByTitle;
    const prod_title = await page.locator(".inventory_item a div").allTextContents();
    console.log(prod_title);
    // console.log(prod_title.first())
    console.log(title);
    const my_fav = "Test.allTheThings() T-Shirt (Red)";
    const count = await product.count();
    for (let i = 0; i < count; i++) {
        if (await product.nth(i).locator("a div").textContent() == my_fav) {
            await product.nth(i).getByText("Add to cart").click()
            console.log(await product.nth(i).locator("a div").textContent())
            console.log("done")
        }

    }
    console.log(await page.locator(".shopping_cart_badge").textContent())
    await page.locator(".shopping_cart_link").click();
    const your_item = await page.locator(".inventory_item_name").textContent()
    console.log("Your item is" + your_item)
    if (your_item == my_fav) {
        console.log("you item matches")
        await page.getByRole("button", { name: "Checkout" }).click()
        await page.getByPlaceholder("First name").pressSequentially("Murthy")
        await page.getByPlaceholder("Last Name").fill("Nadar")

        await page.getByPlaceholder("Zip/Postal Code").fill("400033")
        await page.getByText("Continue").click()
        console.log("/n",await page.locator(".cart_item").textContent())
        console.log(await page.locator(".checkout_summary_container").textContent())
        await page.getByRole("button").nth(1).click()
        console.log(page.title)

    }

    else {

        console.log("invalid item")
    }



    console.log(count);
    console.log(await page.getByTitle);






}

)