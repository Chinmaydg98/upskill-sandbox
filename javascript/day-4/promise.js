// Load every URL and return the results in the same order as the URLs.
export async function loadMany(urls, fetchFn) {
    const promises = urls.map((x) => fetchFn(x));

    return Promise.all(promises);
}
console.log(new Date());
console.log(await loadMany(['a', 'b', 'c', 'd', 'e'], fakeFetch));
console.log(new Date());

// Same as above, only tolerate failure.
export async function loadMany_allowFailure(urls, fetchFn) {
    const promises = urls.map((x) => fetchFn(x));

    return Promise.allSettled(promises);
}
console.log(new Date());
// console.log(await loadMany(['a', 'b', 'c', 'd', 'e'], fakeFetch)); - Fails on even one Promise reject
console.log(await loadMany_allowFailure(['a', 'badurl1', 'c', 'badurl2', 'e', 'xyz'], fakeFetch));
console.log(new Date());

export function fakeFetch(url){
    const badUrls = [ 'badurl1', 'badurl2', 'xyz'];

    return new Promise((resolve, reject) => {
        if (!badUrls.includes(url))
            setTimeout(() => { resolve(`${url} - Fetch SUCCESS`) }, 1000);
        else
            setTimeout(() => { reject(`${url} - Fetch FAILURE`) }, 5000);
    });
}