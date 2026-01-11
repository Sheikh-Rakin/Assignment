import { test, expect } from '@playwright/test'

import loginActions from '../page_objects/login/loginActions'

const username = "standard_user"
const password = "secret_sauce"

test.describe('Login tests sauce demo', () => {
    let checkout
    test.beforeEach(async({ page }) => {
        login = new loginActions(page)
        await page.goto('https://www.saucedemo.com/')
    })
    test('successfully LogIn valid info', async({ page, context }) => {
        // await page.pause()
        await checkout.clickHamburgerMenu()
        await page.waitForTimeout(3000)
        await checkout.clickResetState()

        await checkout.addBagPackCart()
        await checkout.addBikeLightCart()
        await checkout.addTShirtCart()

        await checkout.clickOnCheckOutPage()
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