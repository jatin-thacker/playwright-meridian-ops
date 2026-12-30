import { OrdersPageLocators } from "../locators/OrdersPageLocator";
import { buildQueryParam } from "../utils/BuildQueryString"; 
import { expect } from "@playwright/test";

/**
 * @typedef {object} OrderFilters
 * @property {string} [status] - visible label of the status, e.g. 'Pending'
 * @property {string} [city] - option value of the city, e.g. 'Jaipur'
 * @property {string} [customer] - text the customer name contains
 * @property {string} [rows] - rows per page: '5', '10' or '25'
 * @property {string} [orderNumber] - the order number, e.g. 'ORD-4103' (applyFilters doesn't use it)
 */

/**
 * @typedef {object} OrderRowValues
 * @property {string} status - status shown in the row, e.g. 'Cancelled'
 * @property {string} quantity - quantity shown in the row, as text, e.g. '5'
 */

/** Page object for the orders page. */
export class OrderPage {
    /**
     * Stores the page and creates the orders page's locators.
     * @param {import('@playwright/test').Page} page - the Playwright page from the test
     */
    constructor(page){
        this.page = page; 
        this.locators = new OrdersPageLocators(page);
    }

    /**
     * Sets each filter that was given, then clicks "Apply".
     * @param {OrderFilters} filterOptions - the filters to apply
     * @returns {Promise<void>}
     */
    async applyFilters(filterOptions){
        if(filterOptions.status){
            await this.locators.statusFilter.selectOption ( {label: `${filterOptions.status}`});
        }
        if(filterOptions.city){
            await this.locators.cityFilter.selectOption( {value: `${filterOptions.city}`});
        }
        if(filterOptions.customer){
            await this.locators.customerInputField.fill(filterOptions.customer);
        }
        if(filterOptions.rows){
            await this.locators.rowsPerPage.selectOption(filterOptions.rows);
        }
        await this.locators.applyButton.click();
    }

    /**
     * Reads the total from the page indicator, e.g. 3 from "Page 1 of 3".
     * Doesn't wait for the orders to load or a filter to finish.
     * @returns {Promise<number>} the total number of pages
     */
    async getPagesCount(){
        const text = await this.locators.pages.innerText();   // "Page 1 of 3"
        const match = text.match(/of (\d+)/);                  // ["of 3", "3"]
        return Number(match[1]);                               // 3
    }

    /**
     * Reads the current page from the page indicator, e.g. 1 from "Page 1 of 3".
     * Doesn't wait for the orders to load or a filter to finish.
     * @returns {Promise<number>} the current page number
     */
    async getCurrentPage(){
        const text = await this.locators.pages.innerText();   // "Page 1 of 3"
        const match = text.match(/(\d+) of/);                 // ["1 of", "1"]
        return Number(match[1]);                               // 1
    }

    /**
     * Opens the orders page with the query string from the env variables.
     * @returns {Promise<void>}
     */
    async navigateToOrderPage(){
        let queryParam = buildQueryParam();
        await this.page.goto(`/orders.html${queryParam}`)
    }

    /**
     * Finds the order's row, paging forward if needed, and clicks its "Edit" button.
     * @param {string} orderNumber - the order number, e.g. 'ORD-4103'
     * @returns {Promise<void>}
     * @throws {Error} if the order isn't on the current page or any later one
     */
    async clickEditOnOrderRow(orderNumber){
        if (!await this.getPageWhereOrderExists(orderNumber)){
            throw new Error(`Order ${orderNumber} was not found on any page.`);
        }
        await this.locators.orderEditRow(orderNumber).click();
    }

    /**
     * Waits for the orders to load, then clicks "Next" until the order's row is on the page.
     * Starts from the current page and only goes forward. Stops on the page with the row.
     * @param {string} orderNumber - the order number, e.g. 'ORD-4103'
     * @returns {Promise<boolean>} true if the row was found, false if the last page was reached without it
     */
    async getPageWhereOrderExists(orderNumber){
        await expect(this.locators.loading).toHaveCount(0);
        const totalPages = await this.getPagesCount();
        let currentPage = await this.getCurrentPage();
        while(currentPage <= totalPages){
            await expect(this.locators.pages).toHaveText(`Page ${currentPage} of ${totalPages}`);
            if( await this.locators.orderRow(orderNumber).count() > 0 ){
                return true; 
            }
            if(currentPage < totalPages){          // "Next" is disabled on the last page
                await this.locators.nextButton.click();
            }
            currentPage = currentPage + 1;
        }
        return false;

    }

    /**
     * Finds the order's row, paging forward if needed, and reads its status and quantity.
     * @param {string} orderNumber - the order number, e.g. 'ORD-4103'
     * @returns {Promise<OrderRowValues>} the values shown in the row
     * @throws {Error} if the order isn't on the current page or any later one
     */
    async getOrderValuesFromTheRow(orderNumber){
        if (!await this.getPageWhereOrderExists(orderNumber)){
            throw new Error(`Order ${orderNumber} was not found on any page.`);
        }
        const thisOrderRow = this.locators.orderRow(orderNumber);
        const status = await thisOrderRow.getByTestId('cell-status').innerText();
        const quantity = await thisOrderRow.getByTestId('cell-qty').innerText();
        return { status: status, quantity: quantity };
    }


    /**
     * Clicks "Clear", which resets every filter, goes back to 10 rows per page and to page 1.
     * @returns {Promise<void>}
     */
    async clearFilter(){
        await this.locators.clearButton.click();
    }
}