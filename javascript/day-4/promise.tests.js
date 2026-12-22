import {loadMany, loadMany_allowFailure, fakeFetch } from './promise.js';

// Empty test
console.log('-----------TESTS-1-----------');
console.log('Empty arrays - loadMany(), loadMany_allowFailure()');
console.log(await loadMany([], fakeFetch));
console.log(await loadMany_allowFailure([], fakeFetch));

// All success test
console.log('-----------TESTS-2-----------');
console.log('All success test - loadMany(), loadMany_allowFailure()');
console.log(await loadMany(['a', 'b', 'c', 'd', 'e'], fakeFetch));
console.log(await loadMany_allowFailure(['a', 'b', 'c', 'd', 'e'], fakeFetch));

// Mixed cases test
console.log('-----------TESTS-3-----------');
console.log('Mixed cases test - loadMany_allowFailure()');
console.log(await loadMany_allowFailure(['a', 'badurl1', 'c', 'badurl2', 'e', 'xyz'], fakeFetch));

// All failure test
console.log('-----------TESTS-4-----------');
console.log('All failure test - loadMany_allowFailure()');
console.log(await loadMany_allowFailure(['badurl1', 'badurl2', 'xyz'], fakeFetch));
