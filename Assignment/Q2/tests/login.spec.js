import { test, expect } from '@playwright/test'

import loginActions from '../page_objects/checkout/checkoutActions'

const firstName = "SK"
const lastName = "Rakin"
const zip = "1212"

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

        await context.storageState({ path: 'auth.json' })
    })
})