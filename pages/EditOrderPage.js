import { EditOrderLocator } from "../locators/EditOrderLocator";
import { expect } from "@playwright/test";

/**
 * @typedef {object} OrderNewValues
 * @property {string} newOrderStatus - visible label of the new status, e.g. 'Cancelled'
 * @property {number} newOrderQuantity - the new quantity, from 1 to 99
 */

/** Page object for the "Edit order" dialog on the orders page. */
export class EditOrderPage{
    /**
     * Stores the page and creates the dialog's locators.
     * @param {import('@playwright/test').Page} page - the Playwright page from the test
     */
    constructor(page){
        this.page = page; 
        this.locators = new EditOrderLocator(page);
    }

    /**
     * Picks the status in the dialog.
     * @param {string} orderStatus - the status's visible label, e.g. 'Cancelled'
     * @returns {Promise<void>}
     */
    async editOrderStatus(orderStatus){
        await this.locators.statusDropdown.selectOption(orderStatus);
    }

    /**
     * Replaces the quantity in the dialog.
     * @param {number} orderQuantity - the new quantity, from 1 to 99
     * @returns {Promise<void>}
     */
    async editOrderQuantity(orderQuantity){
        await this.locators.quantity.fill(`${orderQuantity}`);
    }

    /**
     * Clicks "Save changes" and waits for the dialog to close, which it does once the save succeeds.
     * @returns {Promise<void>}
     */
    async clickSaveButton(){
        await this.locators.saveButton.click();
        await expect(this.locators.dialog).toBeHidden();
    }
}