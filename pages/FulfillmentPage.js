import { FulfillmentPageLocator } from "../locators/FulfillmentPageLocator";
import { toPickerDate } from "../utils/DateHelper";
import { expect } from "@playwright/test";

/**
 * @typedef {object} FulfillmentDetails
 * @property {string} name - customer name
 * @property {string} customerPhoneNumber - 10-digit phone number
 * @property {string} customerEmail - customer email address
 * @property {string} purchaseOrderNumber - purchase order number
 * @property {string} priority - visible label of the priority option, e.g. 'Express'
 * @property {string} serviceLevel - visible label of the service level, e.g. 'Air (2-3 days)'
 * @property {string} courier - visible label of the courier, e.g. 'India Post'
 * @property {string} pickupDate - pickup date as YYYY-MM-DD
 * @property {string} estimatedDate - estimated date as YYYY-MM-DD
 */

/** Page object for the fulfilment page and its four steps. */
export class FulfillmentPage{
    /**
     * @param {import('@playwright/test').Page} page - the Playwright page from the test
     */
    constructor(page){
        this.page = page;
        this.locators = new FulfillmentPageLocator(page);
    }

    /**
     * Step 1: fills in the customer details and clicks "Next".
     * @param {FulfillmentDetails} details - the order data to enter
     * @returns {Promise<void>}
     */
    async fillCustomerDetailsStepOne(details){
        await this.locators.customerName.fill(details.name);   
        await this.locators.customerPhoneNumber.fill(details.customerPhoneNumber);
        await this.locators.customerEmail.fill(details.customerEmail);
        await this.locators.purchaseOrderNumber.fill(details.purchaseOrderNumber);
        await this.locators.priority(details.priority).check();
        await this.locators.stepOneNextButton.click();
    }

    /**
     * Step 2: fills in the shipment details, picks the estimated date in the
     * date picker and continues to the documents step.
     * @param {FulfillmentDetails} details - the order data to enter
     * @returns {Promise<void>}
     * @throws {Error} if the date picker doesn't reach the estimated month within 12 clicks
     */
    async fillCustomerDetailsStepTwo(details){
        await this.locators.serviceLevel.selectOption( {label: details.serviceLevel});
        await this.locators.courierInput.press('ArrowDown');
        await this.locators.courier(details.courier).click();
        await this.locators.pickupDate.fill(details.pickupDate);
        await this.locators.estimatedDatePicker.click();
        let outputDate =  toPickerDate(details.estimatedDate);
        const month = this.locators.datepickerMonth;
        let count = 1; 
        while ( await month.innerText() !== `${outputDate.month} ${outputDate.year}` && count <= 12){
            await this.locators.datepickerNext.click();
            count++; 
        }
        if (await month.innerText() != `${outputDate.month} ${outputDate.year}`){
            throw new Error("Something is wrong.");
        }
        await this.locators.day(Number(outputDate.date)).click();
        await this.locators.continueToDocuments.click();
    }

    /**
     * Step 3: continues to the review step without adding any documents.
     * @param {FulfillmentDetails} details - the order data (not used yet)
     * @returns {Promise<void>}
     */
    async fillCustomerDetailsStepThree(details){
        await this.locators.continueToReview.click();
    }

    /**
     * Step 4: ticks the confirmation checkbox and submits the fulfilment.
     * @param {FulfillmentDetails} details - the order data (not used yet)
     * @returns {Promise<void>}
     */
    async fillCustomerDetailsStepFour(details){
        await this.locators.checkboxConfirm.check();
        await this.locators.submitButton.click();

    }

    /**
     * Waits for the created order ID element to show and reads its text.
     * @returns {Promise<string>} the element's full text
     */
    async fetchOrderId(){
        await expect(this.locators.orderSuccessMessage).toBeVisible();
        let orderId = await this.locators.orderSuccessMessage.innerText();
        //orderId = orderId.split(' ');
        //orderId = orderId[1];
        return orderId;
    }
}