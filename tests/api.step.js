import { buildQueryParam } from './../utils/BuildQueryString'
import { generateAPIRequest, generateAPIResponse } from './../utils/apiHelper.js'
import { expect } from '@playwright/test'

export async function fetchOrderByAPI(request, orderId, orderDetails){
    const requestEndPoint = `/api/live/orders/${orderId}${buildQueryParam()}`
    const requestInfo = generateAPIRequest (requestEndPoint, 'get', null)
    const response = await request.get(requestEndPoint);
    const body = await response.json();
    const responseCode = await response.status();
    const responseInfo = generateAPIResponse(body, responseCode)
    expect.soft(body).toMatchObject(orderDetails);
    expect.soft(responseCode).toBeOK();
    
    const output = { requestInfo, responseInfo }
    return output;
}