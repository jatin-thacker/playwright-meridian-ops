import { LoginPageLocator } from "../locators/LoginPageLocator";

/**
 * @typedef {object} Credentials
 * @property {string} username - the work email to sign in with
 * @property {string} password - the password to sign in with
 */

/** Page object for the login page. */
export class LoginPage {
    /**
     * Stores the page and creates the login page's locators.
     * @param {import('@playwright/test').Page} page - the Playwright page from the test
     */
    constructor(page){
        this.page = page;
        this.locators = new LoginPageLocator(page);
    };

    /**
     * Fills in the credentials, clears "Keep me signed in" and clicks "Sign in".
     * @param {Credentials} credentials - the user to sign in as
     * @returns {Promise<void>}
     */
    async completeLogin(credentials){
        await this.locators.workEmail.fill(credentials.username);
        await this.locators.password.fill(credentials.password);
        if (await this.locators.rememberMe.isChecked()){
            await this.locators.rememberMe.uncheck();
        };
        await this.locators.signInButton.click();

    }
}