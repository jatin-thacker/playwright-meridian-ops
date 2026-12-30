import { test, expect } from '@playwright/test';
import { enterCustomerDetails, enterDocuments, enterShipmentDetails, reviewAndSubmit} from './fulfillment.step'
import { loginToThePage } from './login.step';
import { verifyOrderId } from './fulfillment.step';
import { apiStep, step } from '../utils/steps';
import { filterOptionsOnOrder } from './order.step';
import { checkOrderUpdate } from './order.step'
import { buildQueryParam } from "../utils/BuildQueryString"; 
import { fetchOrderByAPI } from './api.step';

/** Before each test: logs in and opens the fulfillment page. */
test.beforeEach(async ({ page }) => {
  await step(page, 'Log in', async () => {
    const credentials = {
      username: `${process.env.USER_NAME}`,
      password: `${process.env.PASSWORD}`,
    }
    await loginToThePage(page, credentials)
  });

  await step(page, 'Open the fulfillment page', async () => {
    let queryParam = buildQueryParam();
    await page.goto(`/fulfilment.html${queryParam}`);
    await expect(page.getByRole('heading', { name: 'Raise a fulfilment' })).toBeVisible();
  });
});

/** Creates an order, filters the orders page, edits the order and checks its new values, then checks the order through the API. */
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
  const filterOptions ={
    // status: 'Pending',
    //city: 'Jaipur',
    //customer: 'Pillai',
    rows: '25',
  }
  const orderNewValues = { 
    //id: "ORD-4108",
    customer: details.name,
    //city: "Bengaluru",
    status: "cancelled",
    //sku: "MRD-1003",
    //item: "Halcyon Burr Grinder",
    //qty: 2,
    //totalInr: 23800,
    // placedAt: "2026-09-24"
  }
  const orderNewValuesToBeEdited = {
    newOrderStatus: 'Cancelled' , 
    newOrderQuantity: 5,
  }
  let orderId; 
  await step(page, "Customer Details", async () => {
    await enterCustomerDetails(page, details);
  });  
  await step(page, "Shipment Details", async () => {
    await enterShipmentDetails(page, details);
  });  
  await step(page, "Enter Documents", async () => {
    await enterDocuments(page, details);
  });  
  await step(page, "Review and Submit", async () => {
    await reviewAndSubmit(page, details);
  });
  await step(page, "Verify Order", async () => {
    orderId = await verifyOrderId(page);
  });
  
  filterOptions.orderNumber = orderId;
  await step(page, "Order Page Navigation and Filter", async () => {
    await filterOptionsOnOrder(page, filterOptions)
  })
  await step(page, "Edit the order details and check the update", async () => {
    await checkOrderUpdate(page, orderId, orderNewValuesToBeEdited);
  })
  await apiStep(page, 'Verify the order from API', async() => {
    return await fetchOrderByAPI(page.request, orderId, orderNewValues)
  })

});