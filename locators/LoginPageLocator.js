/**
 * Locators for the login page.
 * Holds locators only. Actions and assertions live in the test or a page object.
 */
export class LoginPageLocator{
    /**
     * Creates the locators for the login page.
     * @param {import('@playwright/test').Page} page - the Playwright page from the test
     */
    constructor(page){
        this.page = page; 
        this.workEmail = page.getByRole('textbox', { name: 'Work email'});
        this.password = page.locator('#password');
        this.rememberMe = page.getByRole('checkbox', {name: 'Keep me signed in on this device'});
        this.signInButton = page.getByRole('button', { name: 'Sign in'});
    }

};