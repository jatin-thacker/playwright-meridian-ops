/**
 * Locators for the fulfillment page (all four steps and the success message).
 * Holds locators only. Actions and assertions live in the test or a page object.
 */
export class FulfillmentPageLocator{
    /**
     * Creates the locators for the fulfillment page.
     * @param {import('@playwright/test').Page} page - the Playwright page from the test
     */
    constructor(page){
        /** The page these locators search on. */
        this.page = page;

        /** Customer name text box, found by its accessible name. */
        this.customerName = page.getByRole("textbox", {name: "Customer name"} );

        /** Customer email field, found by data-testid="cust-email". */
        this.customerEmail = page.getByTestId("cust-email");

        /**
         * Phone number field, found by placeholder.
         * Its label's "for" doesn't match the input's id (a known accessibility bug),
         * so getByLabel can't find it.
         */
        this.customerPhoneNumber = page.getByPlaceholder("10 digits");

        /** Purchase order field. The input sits inside its label, so getByLabel works. */
        this.purchaseOrderNumber = page.getByLabel("Purchase order number");

        /** "Next" button that moves from step 1 to step 2. */
        this.stepOneNextButton = page.getByTestId("step-1-next");


        this.serviceLevel = page.getByTestId("service-level");
        this.pickupDate = page.locator("#pickup-date");
        this.courierInput = page.getByRole("combobox").and(page.locator("#courier-input"));
        this.estimatedDatePicker = page.getByTestId("open-datepicker");
        this.datepickerMonth = page.getByTestId("datepicker-month");
        this.datepickerNext = page.getByTestId("datepicker-next");
        this.continueToDocuments = page.getByRole("button", { name: "Continue to documents", exact: true});

        this.continueToReview = page.getByRole("button", { name: "Continue to review", exact: true});
        this.checkboxConfirm = page.getByRole("checkbox").and(page.getByTestId("confirm-accurate"))
        this.submitButton = page.getByRole("button", {name: 'Submit fulfilment'});

        this.orderSuccessMessage = page.getByTestId('created-order-id');

    }

    /**
     * Radio button for a priority option, found by its visible label.
     * Built on each call, because the value isn't known when the object is made.
     * @param {string} name - the option's visible label, e.g. 'Express'
     * @returns {import('@playwright/test').Locator}
     */
    priority(name) {
        return this.page.getByRole("radio", { name: name});
    };

    /**
     * Option in the courier list, found by its visible label.
     * @param {string} name - the courier's visible label, e.g. 'India Post'
     * @returns {import('@playwright/test').Locator}
     */
    courier(name){
        return this.page.getByRole("option", { name: name});
    };

    /**
     * Day cell in the date picker's current month.
     * @param {number} date - the day of the month, e.g. 29
     * @returns {import('@playwright/test').Locator}
     */
    day(date){
        return this.page.getByTestId("datepicker-grid").getByRole("cell", { name: date, exact: true});
    };

}