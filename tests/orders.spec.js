// import { test, expect } from  '@playwright/test'    
// import { buildQueryParam } from "../utils/BuildQueryString"; 


// test.beforeEach ( async ( {page}) => {
//     let queryParam = buildQueryParam();
//     await page.goto(`https://practice.learnplayforge.com/orders.html${queryParam}`);
//     } );

// test ( 'Deleting an order', async ({page}) => {
//     page.once( 'dialog', dialog => dialog.accept() );
//     await page.getByRole("row").filter({hasText: 'ORD-4103'}).getByRole("button", { name: "Delete" }).click();
//     await expect(page.getByRole("row").filter({hasText: 'ORD-4103'})).toHaveCount(0);
// });

// test ( 'Not Deleting an order', async ({page}) => {
//     page.once( 'dialog', dialog => dialog.dismiss() );
//     await page.getByRole("row").filter({hasText: 'ORD-4103'}).getByRole("button", { name: "Delete" }).click();
//     await expect(page.getByRole("row").filter({hasText: 'ORD-4103'})).toHaveCount(1);
// });