/**
 * Locators for the Fulfilment page (step 1: customer details and courier).
 * Holds locators only. Actions and assertions live in the test or a page object.
 */
export class FulfillmentPageLocator{
    /**
     * @param {import('@playwright/test').Page} page - the Playwright page from the test
     */
    constructor(page){
        /** The page these locators search on. */
        this.page = page;

        /** Customer name text box, found by its accessible name. */
        this.customer_name = page.getByRole("textbox", {name: "Customer name"} );

        /** Customer email field, found by data-testid="cust-email". */
        this.customer_email = page.getByTestId("cust-email");

        /**
         * Phone number field, found by placeholder.
         * Its label's "for" doesn't match the input's id (a known accessibility bug),
         * so getByLabel can't find it.
         */
        this.customer_phone_number = page.getByPlaceholder("10 digits");

        /** Purchase order field. The input sits inside its label, so getByLabel works. */
        this.purchase_order_number = page.getByLabel("Purchase order number");

        /** "Next" button that moves from step 1 to step 2. */
        this.step_one_next_button = page.getByTestId("step-1-next");


        this.service_level = page.getByTestId("service-level");
        this.pickup_date = page.locator("#pickup-date");
        this.courier_input = page.getByRole("combobox").and(page.locator("#courier-input"));
        this.estimated_date_picker = page.getByTestId("open-datepicker");
        this.datepicker_month = page.getByTestId("datepicker-month");
        this.datepicker_next = page.getByTestId("datepicker-next");
        this.continue_to_documents = page.getByRole("button", { name: "Continue to documents", exact: true});

        this.continue_to_review = page.getByRole("button", { name: "Continue to review", exact: true});
        this.checkbox_confirm = page.getByRole("checkbox").and(page.getByTestId("confirm-accurate"))
        this.submitButton = page.getByRole("button", {name: 'Submit fulfilment'});
    }

    /**
     * Radio button for a courier option, found by its visible label.
     * Built on each call, because the value isn't known when the object is made.
     * @param {string} name - the option's visible label, e.g. 'Canada Post'
     * @returns {import('@playwright/test').Locator}
     */
    priority(name) {
        return this.page.getByRole("radio", { name: name});
    };

    courier(name){
        return this.page.getByRole("option", { name: name});
    };

    day(date){
        return this.page.getByTestId("datepicker-grid").getByRole("cell", { name: date, exact: true});
    };

}