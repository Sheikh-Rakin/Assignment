import checkoutObjects from "./checkoutObjects"

export default class loginActions {
    constructor(page) {
        this.page = page
        this.locators = new loginObjects(page)
    }

    async clickHamburgerMenu() {
        await this.locators.hamburgerMenu.click()
    }

    async clickResetState() {
        await this.locators.resetState.click()
    }
    async addBagPackCart() {
        await this.locators.bagPack.click()
    }
    async addBikeLightCart() {
        await this.locators.bikeLight.click()
    }
    async addTShirtCart() {
        await this.locators.tShirt.click()
    }
    async clickOnCheckOutPage() {
        await this.locators.checkOutPage.click()
    }
    async clickOnCheckOutBtn() {
        await this.locators.checkOutBtn.click()
    }

    async enterFirstName(firstName) {
        await this.locators.firstName.fill(firstName)
    }

    async enterLastName(lastName) {
        await this.locators.lastName.fill(lastName)
    }
    async enterZipCode(zip) {
        await this.locators.zipCode.fill(zip)
    }
    async clickOnContinueBtn() {
        await this.locators.continueBtn.click()
    }
    async clickOnFinishBtn() {
        await this.locators.finishBtn.click()
    }

}