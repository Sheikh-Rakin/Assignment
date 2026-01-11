export default class loginObjects {
    constructor(page) {
        this.page = page
        this.usernameInput = this.page.locator('//input[@name="user-name"]')
        this.passwordInput = this.page.locator('//input[@name="password"]')
        this.buttonLogin = this.page.locator('//input[@name="login-button"]')
    }
}