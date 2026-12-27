import {test} from '@playwright/test'
import { LoginPage } from '../pages/LoginPage'
import { buildQueryParam } from "../utils/BuildQueryString"


/**
 * Opens the login page and signs in.
 * @param {import('@playwright/test').Page} page - the Playwright page from the test
 * @param {import('../pages/LoginPage').Credentials} credentials - the user to sign in as
 * @returns {Promise<void>}
 */
export async function loginToThePage(page, credentials){
        let queryParam = buildQueryParam();
        const loginPage = new LoginPage(page);
        await page.goto(`/login.html${queryParam}`)
        await loginPage.completeLogin(credentials);
}