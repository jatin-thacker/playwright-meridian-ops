import { test, expect } from '@playwright/test';
import { FulfillmentPage } from '../pages/FulfillmentPage';

/**
 * Step 1: fills in the customer details and moves on to the shipment step.
 * @param {import('@playwright/test').Page} page - the Playwright page from the test
 * @param {import('../pages/FulfillmentPage').FulfillmentDetails} details - the order data to enter
 * @returns {Promise<void>}
 */
export async function enterCustomerDetails(page, details)
{
    const fulfillmentPage = new FulfillmentPage(page);
    await fulfillmentPage.fillCustomerDetailsStepOne(details);
}

/**
 * Step 2: fills in the shipment details and checks the service level is 'air'.
 * @param {import('@playwright/test').Page} page - the Playwright page from the test
 * @param {import('../pages/FulfillmentPage').FulfillmentDetails} details - the order data to enter
 * @returns {Promise<void>}
 */
export async function enterShipmentDetails(page, details) 
{
    const fulfillmentPage = new FulfillmentPage(page);
    await fulfillmentPage.fillCustomerDetailsStepTwo(details);
    await expect(fulfillmentPage.locators.serviceLevel).toHaveValue('air');
}

/**
 * Step 3: continues past the documents step and checks the submit button is still disabled.
 * @param {import('@playwright/test').Page} page - the Playwright page from the test
 * @param {import('../pages/FulfillmentPage').FulfillmentDetails} details - the order data
 * @returns {Promise<void>}
 */
export async function enterDocuments(page, details) 
{
    const fulfillmentPage = new FulfillmentPage(page);
    await fulfillmentPage.fillCustomerDetailsStepThree(details);
    await expect(fulfillmentPage.locators.submitButton).toBeDisabled();
}

/**
 * Step 4: confirms the details are accurate and submits the fulfillment.
 * @param {import('@playwright/test').Page} page - the Playwright page from the test
 * @param {import('../pages/FulfillmentPage').FulfillmentDetails} details - the order data
 * @returns {Promise<void>}
 */
export async function reviewAndSubmit(page, details)
{    const fulfillmentPage = new FulfillmentPage(page);
    await fulfillmentPage.fillCustomerDetailsStepFour(details);
}

/**
 * Step 4 (continued): waits for the success message and returns its text.
 * @param {import('@playwright/test').Page} page - the Playwright page from the test
 * @returns {Promise<string>} the text of the created order ID element
 */
export async function verifyOrderId(page)
{
    const fulfillmentPage = new FulfillmentPage(page);
    const orderId = await fulfillmentPage.fetchOrderId();
    return orderId
}