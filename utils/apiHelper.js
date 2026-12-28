export function generateAPIRequest(endpoint, method, request) {
    const output = `
        Endpoint: ${endpoint}
        Method: ${method}
        Request: ${request ? JSON.stringify(request, null, 2) : "No request body"}`
    return output
}

export function generateAPIResponse(responseCode, responseBody) {
    const output = `
        Response Code: ${responseCode}
        Response Body: ${responseBody ? JSON.stringify(responseBody, null, 2) : "No response body"}`
    return output
}