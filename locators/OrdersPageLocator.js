/**
 * Locators for the orders page (filters, pager, loading placeholder and table rows).
 * Holds locators only. Actions and assertions live in the test or a page object.
 */
export class OrdersPageLocators {
    /**
     * Creates the locators for the orders page.
     * @param {import('@playwright/test').Page} page - the Playwright page from the test
     */
    constructor(page){
        this.page = page;
        this.statusFilter = page.getByRole("combobox", {name: 'Status'});
        this.cityFilter = page.getByRole("combobox", {name: 'City'});
        this.customerInputField = page.getByTestId('filter-query');
        this.rowsPerPage = page.locator('#page-size');
        this.applyButton = page.getByTestId('apply-filters');
        this.clearButton = page.getByRole("button", { name: 'Clear'});
        this.nextButton = page.getByRole("button", { name: 'Next' });
        this.pages = page.getByTestId('page-indicator');

        /** Placeholder shown while the orders load. The page removes it once they're in. */
        this.loading = page.getByTestId('orders-loading');
    }

    /**
     * Table row(s) containing the given order number.
     * @param {string} orderNumber - the order number, e.g. 'ORD-4103'
     * @returns {import('@playwright/test').Locator}
     */
    orderRow(orderNumber){
        const orderTable = this.page.getByTestId('orders-tbody');
        return orderTable.getByRole("row").filter({ hasText: `${orderNumber}`}); 
    }

    /**
     * "Edit" button in the given order's row.
     * @param {string} orderNumber - the order number, e.g. 'ORD-4103'
     * @returns {import('@playwright/test').Locator}
     */
    orderEditRow(orderNumber){
        const row = this.orderRow(orderNumber);
        return row.getByRole('button', {name: 'Edit', exact: true});
    }


}