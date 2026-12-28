import { buildQueryParam } from './../utils/BuildQueryString'
import { generateAPIRequest, generateAPIResponse } from './../utils/apiHelper.js'
import { expect } from '@playwright/test'

export async function fetchOrderByAPI(request, orderId, orderDetails){
    const requestEndPoint = `/api/live/orders/${orderId}${buildQueryParam()}`
    const requestInfo = generateAPIRequest (requestEndPoint, 'get', null)
    const response = await request.get(requestEndPoint);
    const responseInfo = generateAPIResponse(response.status(), await response.json())
    const body = await response.json()
    expect.soft(body).toMatchObject(orderDetails);
    
    const output = { requestInfo, responseInfo }
    return output;
}