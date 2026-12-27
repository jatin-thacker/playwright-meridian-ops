import { expect } from '@playwright/test';
import { EditOrderPage } from '../pages/EditOrderPage';
import { OrderPage } from '../pages/OrderPage'

/**
 * Opens the orders page and applies the filters.
 * @param {import('@playwright/test').Page} page - the Playwright page from the test
 * @param {import('../pages/OrderPage').OrderFilters} filterOptions - the filters to apply
 * @returns {Promise<void>}
 */
export async function filterOptionsOnOrder(page, filterOptions){
    const orderPage = new OrderPage(page);
    await orderPage.navigateToOrderPage();
    await orderPage.applyFilters(filterOptions);
}

/**
 * Sets the status and quantity in the "Edit order" dialog and saves.
 * The dialog must already be open.
 * @param {import('@playwright/test').Page} page - the Playwright page from the test
 * @param {import('../pages/EditOrderPage').OrderNewValues} orderNewValues - the values to set
 * @returns {Promise<void>}
 */
export async function editOrderValue(page, orderNewValues){
    
    const editOrderPage = new EditOrderPage(page);
    await editOrderPage.editOrderStatus(orderNewValues.newOrderStatus)
    await editOrderPage.editOrderQuantity(orderNewValues.newOrderQuantity);
    await editOrderPage.clickSaveButton();

}

/**
 * Edits an order from the orders page and checks its row shows the new values.
 * Clears the filters after saving, because the new status may not match them.
 * @param {import('@playwright/test').Page} page - the Playwright page from the test
 * @param {string} orderId - the order number, e.g. 'ORD-4103'
 * @param {import('../pages/EditOrderPage').OrderNewValues} orderNewValues - the values to set and check
 * @returns {Promise<void>}
 */
export async function checkOrderUpdate(page, orderId, orderNewValues){
    
    const orderPage = new OrderPage(page);
    await orderPage.clickEditOnOrderRow(orderId);
    await editOrderValue(page, orderNewValues);
    await orderPage.clearFilter();
    const rowValues = await orderPage.getOrderValuesFromTheRow(orderId);
    expect(rowValues.status).toBe(`${orderNewValues.newOrderStatus}`);
    expect(rowValues.quantity).toBe(`${orderNewValues.newOrderQuantity}`);

}