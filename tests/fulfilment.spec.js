import { test , expect } from '@playwright/test'
import { FulfillmentPage } from '../pages/FulfillmentPage';

test.beforeEach ( async ( {page} ) => {
    await page.goto(`/fulfilment.html?seed=${process.env.SEED}&autologin=${process.env.Autologin}`, {waitUntil: "networkidle"} );
});

test ( 'Fulfilling an order', async ({page}) => {
    const details = {
        name: "Jatin",
        customer_phone_number: "4644564566",
        customer_email: "mail@gmail.com",
        purchase_order_number: "23432",
        priority: "Express",
        service_level: "Air (2-3 days)",
        courier: "India Post",
        pickup_date: "2026-12-26",
        estimated_date: "2026-12-29",

    }
    const fulfillmentPage = new FulfillmentPage(page);
    await fulfillmentPage.fillCustomerDetailsStepOne(details);
    await fulfillmentPage.fillCustomerDetailsStepTwo(details);
    await expect(fulfillmentPage.locators.service_level).toHaveValue('air');
    await fulfillmentPage.fillCustomerDetailsStepThree(details);
    await expect(fulfillmentPage.locators.submitButton).toBeDisabled();
    await fulfillmentPage.fillCustomerDetailsStepFour(details);

});