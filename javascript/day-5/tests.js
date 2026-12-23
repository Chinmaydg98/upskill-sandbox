import assert from "node:assert/strict"

assert.equal(2 + 2, 4, 'Test fail message');
console.log('Test 1 passed!'); // assert throws an error in case it fails, 

// assert.equal(2, 3, 'Test fail message');
// console.log('Test 2 failed!'); // Won't run since test fails

// Instead use .throws in case an error is expected
assert.throws(() => assert.equal(2, 3, 'Test fail message'), 'Test fail message');
console.log('Test 2 passed!')

// Or just .notEqual
assert.notEqual(2, 3, 'Test fail message');
console.log('Test 3 passed!'); // Works but remember that it is negative cas

// Async tests
// To check the Promise itself:
await assert.rejects(Promise.reject('Rejected promise'), 'Rejected promise test failed');
console.log('Test 4 passed!');

await assert.doesNotReject(Promise.resolve('Resolved promise'), 'Resolved promise test failed');
console.log('Test 5 passed!');

// To check the actual values
const resp = await Promise.resolve('Resolved promise');
assert.equal(resp, 'Resolved promise', 'Resolved response test failed');
console.log('Test 6 passed!');
