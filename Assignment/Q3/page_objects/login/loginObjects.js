export default class loginObjects {
    constructor(page) {
        this.page = page
        this.usernameInput = this.page.locator('//input[@name="user-name"]')
        this.passwordInput = this.page.locator('//input[@name="password"]')
        this.buttonLogin = this.page.locator('//input[@name="login-button"]')

        this.hamburgerMenu = this.page.locator('//button[@id="react-burger-menu-btn"]')
        this.resetState = this.page.locator('//a[@id="reset_sidebar_link"]')

        this.checkOutPage = this.page.locator('//a[@class="shopping_cart_link"]')
        this.checkOutBtn = this.page.locator('//button[@id="checkout"]')
        this.firstName = this.page.locator('//input[@id="first-name"]')
        this.lastName = this.page.locator('//input[@id="last-name"]')
        this.zipCode = this.page.locator('//input[@id="postal-code"]')
        this.continueBtn = this.page.locator('//input[@id="continue"]')
        this.finishBtn = this.page.locator('//input[@id="finish"]')


    }
}