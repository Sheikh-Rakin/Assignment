import { test, expect } from '@playwright/test'

import loginActions from '../page_objects/login/loginActions'

const username = "performance_glitch_user"
const password = "secret_sauce"


test.describe('Login tests sauce demo', () => {
    let login
    test.beforeEach(async({ page }) => {
        login = new loginActions(page)
        await page.goto('https://www.saucedemo.com/')
    })
    test('successfully LogIn valid info', async({ page, context }) => {
        // await page.pause()
        await login.enterUserName(username)
        await page.waitForTimeout(3000)
        await login.enterPassword(password)
        await login.clickOnLogin()

        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html')
        await expect(page).toHaveTitle('Swag Labs')


        await page.selectOption('.product_sort_container', 'za');

        // Add first product
        const firstAddBtn = page.locator('.inventory_item button').first();
        await firstAddBtn.click();

        // Go to cart
        await page.click('.shopping_cart_link');
        await expect(page.locator('.cart_item')).toHaveCount(1);

        await page.clickOnCheckOutPage();
        await checkout.clickOnCheckOutBtn()
        await checkout.enterFirstName(firstName)
        await checkout.enterLastName(lastName)
        await checkout.enterZipCode(zip)

        await checkout.clickOnContinueBtn()
        const productNames = await page.locator('.inventory_item_name').allTextContents();
        expect(productNames.length).toBe(3);

        const totalLabel = page.locator('.summary_total_label');
        await expect(totalLabel).toContainText('Total: $');


        await checkout.clickOnFinishBtn()

        await expect(page.locator('.complete-header'))
            .toHaveText('Thank you for your order!');


        await context.storageState({ path: 'auth.json' })
    })
})