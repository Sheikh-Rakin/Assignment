export default class checkoutObjects {
    constructor(page) {
        this.page = page
        this.hamburgerMenu = this.page.locator('//button[@id="react-burger-menu-btn"]')
        this.resetState = this.page.locator('//a[@id="reset_sidebar_link"]')
        this.bagPack = this.page.locator('//button[@id="add-to-cart-sauce-labs-backpack"]')
        this.bikeLight = this.page.locator('//button[@id="add-to-cart-sauce-labs-bike-light"]')
        this.tShirt = this.page.locator('//button[@id="add-to-cart-sauce-labs-bolt-t-shirt"]')
        this.checkOutPage = this.page.locator('//a[@class="shopping_cart_link"]')
        this.checkOutBtn = this.page.locator('//button[@id="checkout"]')
        this.firstName = this.page.locator('//input[@id="first-name"]')
        this.lastName = this.page.locator('//input[@id="last-name"]')
        this.zipCode = this.page.locator('//input[@id="postal-code"]')
        this.continueBtn = this.page.locator('//input[@id="continue"]')
        this.finishBtn = this.page.locator('//input[@id="finish"]')


    }
}