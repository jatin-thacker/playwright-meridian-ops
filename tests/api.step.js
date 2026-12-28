import { buildQueryParam } from './../utils/BuildQueryString'
import { generateAPIRequest, generateAPIResponse } from './../utils/apiHelper.js'

export async function fetchOrderByAPI(request, orderId, orderDetails){
    const requestEndPoint = `/api/live/orders/${orderId}${buildQueryParam()}`
    const requestInfo = generateAPIRequest (requestEndPoint, 'get', null)
    const response = await request.get(requestEndPoint);
    const responseInfo = generateAPIResponse(response.status(), await response.json())

    const output = { requestInfo, responseInfo }
    return output;
}