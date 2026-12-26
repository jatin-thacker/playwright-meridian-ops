import { test, expect } from '@playwright/test';
import { FulfillmentPage } from '../pages/FulfillmentPage';
import { enterCustomerDetails, enterDocuments, enterShipmentDetails, reviewAndSubmit} from './fulfilment.step'
import { loginToThePage } from './login.step';
import { verifyOrderId } from './fulfilment.step';

test.beforeEach(async ({ page }) => {
  await test.step('Log in', async () => {
    const credentials = {
      username: 'clerk@meridian.test',
      password: 'Passw0rd!',
    }
    await loginToThePage(page, credentials)
  });

  await test.step('Open the fulfilment page', async () => {
    await page.goto(`/fulfilment.html?seed=${process.env.SEED}`);
    await expect(page.getByRole('heading', { name: 'Raise a fulfilment' })).toBeVisible();
  });
});

test('Fulfilling an order', async ({ page }) => {
  const details = {
    name: 'Jatin',
    customerPhoneNumber: '4644564566',
    customerEmail: 'mail@gmail.com',
    purchaseOrderNumber: '23432',
    priority: 'Express',
    serviceLevel: 'Air (2-3 days)',
    courier: 'India Post',
    pickupDate: '2026-12-26',
    estimatedDate: '2026-12-29',
  };
  const fulfillmentPage = new FulfillmentPage(page);
  await enterCustomerDetails(page, details);
  await enterShipmentDetails(page, details);
  await enterDocuments(page, details);
  await reviewAndSubmit(page, details);
  const orderId = await verifyOrderId(page);
  console.log(orderId);

});