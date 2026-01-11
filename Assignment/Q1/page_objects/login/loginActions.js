import loginObjects from "./loginObjects"

export default class loginActions {
    constructor(page) {
        this.page = page
        this.locators = new loginObjects(page)
    }

    async enterUserName(username) {
        await this.locators.usernameInput.fill(username)
    }

    async enterPassword(password) {
        await this.locators.passwordInput.fill(password)
    }
    async clickOnLogin() {
        await this.locators.buttonLogin.click()
    }
}