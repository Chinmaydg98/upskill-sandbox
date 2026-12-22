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

    for(let i=0; i < urls.length; i++){
        if (i%2 == 0) // Simulate failure
            promises.push(fetchFn(urls[i]));
        else
            promises.push(fetchFn(urls[i], false));
    }

    await Promise.allSettled(promises)
        .then((results) => {
            results.forEach(x => x.status == 'fulfilled' ? promisesResponses.push(x.value) : promisesResponses.push(x.reason));
        });

    return promisesResponses;
}
console.log(new Date());
// console.log(await loadMany(['a', 'b', 'c', 'd', 'e'], fakeFetch)); - Fails on even one Promise reject
console.log(await loadMany_allowFailure(['a', 'b', 'c', 'd', 'e'], fakeFetch));
console.log(new Date());

function fakeFetch(url, isSuccess = true){
    return new Promise((resolve, reject) => {
        if (isSuccess)
            setTimeout(() => { resolve(`${url} - Fetch SUCCESS`) }, 1000);
        else
            setTimeout(() => { reject(`${url} - Fetch FAILURE`) }, 5000);
    });
}