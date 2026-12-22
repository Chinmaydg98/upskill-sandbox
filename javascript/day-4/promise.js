// Load every URL and return the results in the same order as the URLs.
async function loadMany(urls, fetchFn) {
    let promises = [];
    let promisesResponses = [];

    urls.forEach(x => {
        promises.push(fetchFn(x))
    });

    promisesResponses = await Promise.all(promises);

    return promisesResponses;
}
console.log(new Date());
console.log(await loadMany(['a', 'b', 'c', 'd', 'e'], fakeFetch));
console.log(new Date());

// Same as above, only tolerate failure.
async function loadMany_allowFailure(urls, fetchFn) {
    let promises = [];
    let promisesResponses = [];

    urls.forEach(x => {
        promises.push(fetchFn(x))
    });

    promisesResponses = await Promise.allSettled(promises);

    return promisesResponses;
}
console.log(new Date());
// console.log(await loadMany(['a', 'b', 'c', 'd', 'e'], fakeFetch)); - Fails on even one Promise reject
console.log(await loadMany_allowFailure(['a', 'barurl1', 'c', 'barurl2', 'e', 'xyz'], fakeFetch));
console.log(new Date());

function fakeFetch(url){
    const badUrls = [ 'barurl1', 'barurl2', 'xyz'];

    return new Promise((resolve, reject) => {
        if (!badUrls.includes(url))
            setTimeout(() => { resolve(`${url} - Fetch SUCCESS`) }, 1000);
        else
            setTimeout(() => { reject(`${url} - Fetch FAILURE`) }, 5000);
    });
}