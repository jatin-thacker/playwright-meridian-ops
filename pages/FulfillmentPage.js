import { FulfillmentPageLocator } from "../locators/FulfillmentPageLocator";
import { toPickerDate } from "../utils/DateHelper";

export class FulfillmentPage{
    constructor(page){
        this.page = page;
        this.locators = new FulfillmentPageLocator(page);
    }

    async fillCustomerDetailsStepOne(details){
        await this.locators.customer_name.fill(details.name);   
        await this.locators.customer_phone_number.fill(details.customer_phone_number);
        await this.locators.customer_email.fill(details.customer_email);
        await this.locators.purchase_order_number.fill(details.purchase_order_number);
        await this.locators.priority(details.priority).check();
        await this.locators.step_one_next_button.click();
    }

    async fillCustomerDetailsStepTwo(details){
        await this.locators.service_level.selectOption( {label: details.service_level});
        await this.locators.courier_input.press('ArrowDown');
        await this.locators.courier(details.courier).click();
        await this.locators.pickup_date.fill(details.pickup_date);
        await this.locators.estimated_date_picker.click();
        let outputDate =  toPickerDate(details.estimated_date);
        const month = this.locators.datepicker_month;
        let count = 1; 
        while ( await month.innerText() !== `${outputDate.month} ${outputDate.year}` && count <= 12){
            await this.locators.datepicker_next.click();
            count++; 
        }
        if (await month.innerText() != `${outputDate.month} ${outputDate.year}`){
            throw new Error("Something is wrong.");
        }
        await this.locators.day(Number(outputDate.date)).click();
        await this.locators.continue_to_documents.click();
    }

    async fillCustomerDetailsStepThree(details){
        await this.locators.continue_to_review.click();
    }

    async fillCustomerDetailsStepFour(details){
        await this.locators.checkbox_confirm.check();
    }

}