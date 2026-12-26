import {test, expect} from '@playwright/test'
import { LoginPage } from '../pages/LoginPage'

/**
 * Opens the login page and signs in.
 * @param {import('@playwright/test').Page} page - the Playwright page from the test
 * @param {import('../pages/LoginPage').Credentials} credentials - the user to sign in as
 * @returns {Promise<void>}
 */
export async function loginToThePage(page, credentials){
    await test.step('Login to the user', async () => {
        const loginPage = new LoginPage(page);
        await page.goto(`/login.html?seed=${process.env.SEED}`)
        await loginPage.completeLogin(credentials);
    });
}