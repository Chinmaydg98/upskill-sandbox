// Call fetchFn(url), parse the response as JSON, and return the data.
// Reject with a clear error if the response is not OK.
// Let network errors propagate.
async function loadJson(url, fetchFn) {
    const response = await fetchFn(url);
    return response;
}

const mainResponse = await loadJson('http://test.url.com', fakeFetch);
console.log(mainResponse);
console.log(await mainResponse.json());

async function fakeFetch(url){
    return {
        ok: true,
        json: async () => ({ message: 'Success Response', requestedUrl: url})
    }
}
