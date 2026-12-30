import { test } from '@playwright/test'

/**
 * Escapes HTML characters so the text shows exactly as written in an overlay.
 * @param {string | null} text - the text to escape; null becomes 'null'
 * @returns {string} the text with &, < and > escaped
 */
function escapeHtml(text) {
    return String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

/**
 * Overlay for step: a label in the top-left corner with the step name.
 * @param {string} name - the step name to show
 * @returns {string} the overlay's HTML
 */
function stepOverlay(name) {
    return `<div style="position: fixed; top: 24px; left: 24px; max-width: 80vw; box-sizing: border-box; background: rgba(15, 23, 42, 0.92); color: #f8fafc; font-family: 'Segoe UI', Arial, sans-serif; font-size: 24px; font-weight: 600; line-height: 1.3; padding: 14px 24px; border-left: 6px solid #38bdf8; border-radius: 10px; box-shadow: 0 8px 24px rgba(0, 0, 0, 0.35);">${escapeHtml(name)}</div>`;
}

/**
 * Overlay for apiStep: a centred panel with the step name, a title and the multi-line text.
 * @param {string} name - the step name to show
 * @param {string} title - the panel heading, e.g. 'Request'
 * @param {string | null} text - the request or response text; null if the step failed before returning it
 * @returns {string} the overlay's HTML
 */
function apiOverlay(name, title, text) {
    // apiHelper.js indents each label by 8 spaces; trim that for display only
    const lines = escapeHtml(text).replace(/^ {8}(?=[A-Z])/gm, '').trim();
    return `<div style="position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%); width: max-content; min-width: min(600px, 80vw); max-width: 80vw; max-height: 85vh; overflow: hidden; box-sizing: border-box; background: rgba(15, 23, 42, 0.95); color: #f8fafc; font-family: 'Segoe UI', Arial, sans-serif; padding: 24px 32px; border: 2px solid #38bdf8; border-radius: 14px; box-shadow: 0 16px 48px rgba(0, 0, 0, 0.5);">
        <div style="font-size: 18px; color: #cbd5e1;">${escapeHtml(name)}</div>
        <div style="font-size: 26px; font-weight: 700; color: #38bdf8; margin: 4px 0 16px; padding-bottom: 12px; border-bottom: 1px solid #475569;">${title}</div>
        <div style="font-family: Consolas, 'Courier New', monospace; font-size: 20px; line-height: 1.5; text-align: left; white-space: pre-wrap; overflow-wrap: anywhere;">${lines}</div>
    </div>`;
}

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
            overlay = await page.screencast.showOverlay(stepOverlay(name));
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


/**
 * Runs an API call as a named Playwright step in the report.
 * Afterwards, env variables set to 'ON' add extras: CHAPTERS shows a title card, OVERLAYS shows the request and then the response for 5 seconds each.
 * @template {{requestInfo: string, responseInfo: string}} T
 * @param {import('@playwright/test').Page} page - the Playwright page from the test
 * @param {string} name - the step name shown in the report and the overlays
 * @param {() => Promise<T>} body - the API call to run; must return its request and response text
 * @returns {Promise<T>} whatever body returns
 */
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
                overlay = await page.screencast.showOverlay(apiOverlay(name, 'Request', request));
                await page.waitForTimeout(5_000);
                await overlay.dispose();
                overlay = await page.screencast.showOverlay(apiOverlay(name, 'Response', response));                
                await page.waitForTimeout(5_000);
                await overlay.dispose();
            }
        }
    })
}