import { test } from '@playwright/test'

/**
 * Runs body as a named Playwright step in the report.
 * Env variables set to 'ON' add extras: CHAPTERS, OVERLAYS, BEFORE_SCREENSHOTS, AFTER_SCREENSHOTS.
 * @template T
 * @param {import('@playwright/test').Page} page - the Playwright page from the test
 * @param {string} name - the step name shown in the report
 * @param {() => Promise<T>} body - the actions to run inside the step
 * @returns {Promise<T>} whatever body returns
 */
export async function step(page, name, body) {
    return await test.step(name, async () => {
        if (process.env.CHAPTERS === 'ON') {
            await page.screencast.showChapter(name, { duration: 1000 });
        }
        let overlay;
        if (process.env.OVERLAYS === 'ON') {
            overlay = await page.screencast.showOverlay(`<div style="position: fixed; top: 20px; left: 20px; background: rgba(255, 0, 0, 0.6); color: white; font-size: 28px; padding: 12px 24px; border-radius: 8px;">${name}</div>`);
        }
        if (process.env.BEFORE_SCREENSHOTS === 'ON') {
            const before = await page.screenshot();
            await test.info().attach(`Before ${name}`, { body: before, contentType: 'image/png' });
        }
        try {
            const result = await body();
            return result;

        }
        finally { 
            if (process.env.AFTER_SCREENSHOTS === 'ON') {
                const after = await page.screenshot();
                await test.info().attach(`After ${name}`, { body: after, contentType: 'image/png' });
            }
            if (overlay) {
                await overlay.dispose();
            }
        }
    })
}


export async function apiStep(page, name, body) {
    return await test.step(name, async() => {
        let request = null;
        let response = null;
        try{
            const result = await body();
            request = result.requestInfo;
            response = result.responseInfo;
            return result; 
        }
        finally {
            if (process.env.CHAPTERS === 'ON') {
                await page.screencast.showChapter(name, { duration: 1000 });
            }
            let overlay;
            if (process.env.OVERLAYS === 'ON') {
                overlay = await page.screencast.showOverlay(`<div style="position: fixed; top: 20px; left: 20px; background: rgba(255, 0, 0, 0.6); color: white; font-size: 28px; padding: 12px 24px; border-radius: 8px;">${request}</div>`);
                await page.waitForTimeout(5_000);
                await overlay.dispose();
                overlay = await page.screencast.showOverlay(`<div style="position: fixed; top: 20px; left: 20px; background: rgba(255, 0, 0, 0.6); color: white; font-size: 28px; padding: 12px 24px; border-radius: 8px;">${response}</div>`);                
                await page.waitForTimeout(5_000);
                await overlay.dispose();
            }
        }
    })
}