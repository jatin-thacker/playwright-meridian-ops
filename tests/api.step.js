import { buildQueryParam } from './../utils/BuildQueryString'
import { generateAPIRequest, generateAPIResponse } from './../utils/apiHelper.js'
import { expect } from '@playwright/test'

/**
 * Gets an order from the live API and soft-checks its details and the response code.
 * @param {import('@playwright/test').APIRequestContext} request - the request context to call with, e.g. page.request
 * @param {string} orderId - the order number, e.g. 'ORD-4103'
 * @param {object} orderDetails - the fields and values the order must contain, e.g. { status: 'cancelled' }
 * @returns {Promise<{requestInfo: string, responseInfo: string}>} the request and response as text, for apiStep
 */
export async function fetchOrderByAPI(request, orderId, orderDetails){
    const requestEndPoint = `/api/live/orders/${orderId}${buildQueryParam()}`
    const requestInfo = generateAPIRequest (requestEndPoint, 'get', null)
    const response = await request.get(requestEndPoint);
    const body = await response.json();
    const responseCode = await response.status();
    const responseInfo = generateAPIResponse(responseCode, body)
    expect.soft(body).toMatchObject(orderDetails);
    await expect.soft(response).toBeOK();
    
    const output = { requestInfo, responseInfo }
    return output;
}