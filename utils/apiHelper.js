/**
 * Formats an API request as multi-line text for the overlays.
 * @param {string} endpoint - the address that was called, e.g. '/api/live/orders/ORD-4103'
 * @param {string} method - the HTTP method, e.g. 'get'
 * @param {object | null} request - the request body, or null if there is none
 * @returns {string} the endpoint, method and body, one per line
 */
export function generateAPIRequest(endpoint, method, request) {
    const output = `
        Endpoint: ${endpoint}
        Method: ${method}
        Request: ${request ? JSON.stringify(request, null, 2) : "No request body"}`
    return output
}

/**
 * Formats an API response as multi-line text for the overlays.
 * @param {number} responseCode - the HTTP status code, e.g. 200
 * @param {object | null} responseBody - the parsed response body, or null if there is none
 * @returns {string} the status code and body, one per line
 */
export function generateAPIResponse(responseCode, responseBody) {
    const output = `
        Response Code: ${responseCode}
        Response Body: ${responseBody ? JSON.stringify(responseBody, null, 2) : "No response body"}`
    return output
}