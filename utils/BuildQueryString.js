/**
 * Builds the URL query string from the SEED, AUTOLOGIN, MOCK and RUN env variables.
 * Variables that aren't set are left out.
 * @returns {string} e.g. '?seed=42&mock=live', or '' if none are set
 */
function buildQueryParam(){
    let queryParam = ""
    if(process.env.SEED){
        queryParam = queryParam + `&seed=${process.env.SEED}`
    }
    if(process.env.AUTOLOGIN){
        queryParam = queryParam + `&autologin=${process.env.AUTOLOGIN}`
    }
    if(process.env.MOCK){
        queryParam = queryParam + `&mock=${process.env.MOCK}`
    }
    if(process.env.RUN){
        queryParam = queryParam + `&run=${process.env.RUN}`
    }
    queryParam = queryParam.replace('&','?')
    return queryParam;

}

export { buildQueryParam }