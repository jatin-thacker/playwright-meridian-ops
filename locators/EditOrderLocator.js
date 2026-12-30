/**
 * Locators for the "Edit order" dialog on the orders page.
 * Holds locators only. Actions and assertions live in the test or a page object.
 */
export class EditOrderLocator{
    /**
     * Creates the locators for the "Edit order" dialog.
     * @param {import('@playwright/test').Page} page - the Playwright page from the test
     */
    constructor(page){
        this.page = page;

        /** The dialog. The fields below are scoped to it, because the filters also have a "Status" combobox. */
        this.dialog = page.getByRole('dialog', {name: 'Edit order', exact: true});
        this.statusDropdown = this.dialog.getByRole('combobox', {name: 'Status', exact: true});
        this.quantity = this.dialog.getByRole('spinbutton', {name: 'Quantity', exact: true});
        this.saveButton = this.dialog.getByRole('button', {name: 'Save changes', exact: true});
    }
}