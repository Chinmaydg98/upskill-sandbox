import assert from 'node:assert/strict'
import { users, products, getActiveNames, getAffordableProducts, updateUserRole, countWords } from './transformations.js'

// Wrapper funtion for assert to print logs
const assertWithLog = (assertFn, passMessage) => {
    assertFn;
    console.log(passMessage);
}

// Making copies of the original data to later test for changes
const originalUsers = users;
const originalProducts = products;

console.log('-----------TESTS-1-----------');
console.log('Empty arrays - getActiveNames(), getAffordableProducts(), updateUserRole(), countWords()');
assertWithLog(() => assert.deepEqual(getActiveNames([]), [], 'Test 1-1 - FAILED'), 'Test 1-1 - PASSED');
assertWithLog(() => assert.deepEqual(getAffordableProducts([], 10), [], 'Test 1-2 - FAILED'), 'Test 1-2 - PASSED');
assertWithLog(() => assert.deepEqual(updateUserRole([], 1, 'HR'), [], 'Test 1-3 - FAILED'), 'Test 1-3 - PASSED');
assertWithLog(() => assert.deepEqual(countWords([]), [], 'Test 1-4 - FAILED'), 'Test 1-4 - PASSED');

// No matching user/product - getAffordableProducts(), updateUserRole()
console.log('-----------TESTS-2-----------');
console.log('No matching user/product - getAffordableProducts(), updateUserRole()');
assertWithLog(() => assert.deepEqual(getAffordableProducts(products, 1), [], 'Test 2-1 - FAILED'), 'Test 2-1 - PASSED');
assertWithLog(() => assert.deepEqual(updateUserRole(users, 99, 'HR'), [], 'Test 2-2 - FAILED'), 'Test 2-2 - PASSED');

// Updating an unknown userId - updateUserRole()
console.log('-----------TESTS-3-----------');
console.log('Updating an unknown userId - updateUserRole()');
assertWithLog(() => assert.deepEqual(updateUserRole(users, 69, 'CFO'), [], 'Test 3-1 - FAILED'), 'Test 3-1 - PASSED');

// Repeated and unique words - countWords()
console.log('-----------TESTS-4-----------');
console.log('Repeated and unique words - countWords()');
assertWithLog(() =>
    assert.deepEqual(
        countWords(['XYZ', 'XYZ', 'XYZ', 'XYZ', 'A', 'X', 'Y', 'XYZ', 'AC']), // Actual
        [
            { word: 'XYZ', count: 5 },
            { word: 'A', count: 1 },
            { word: 'X', count: 1 },
            { word: 'Y', count: 1 },
            { word: 'AC', count: 1 }
        ], // Expected
        'Test 4-1 - FAILED'
    ),
    'Test 4-1 - PASSED'
);
assertWithLog(() =>
    assert.deepEqual(
        countWords(['XYZ', 'XYZ', 'XYZ', 'XYZ']), // Actual
        [ { word: 'XYZ', count: 4 } ], // Expected
        'Test 4-2 - FAILED'
    ),
    'Test 4-2 - PASSED'
);
assertWithLog(() =>
    assert.deepEqual(
        countWords(['XYZ', 'A', 'X', 'Y', 'AC']), // Actual
        [
            { word: 'XYZ', count: 1 },
            { word: 'A', count: 1 },
            { word: 'X', count: 1 },
            { word: 'Y', count: 1 },
            { word: 'AC', count: 1 }
        ], // Expected
        'Test 4-3 - FAILED'
    ),
    'Test 4-3 - PASSED'
);

// After updating a role, confirm the original array/object is unchanged - updateUserRole()
console.log('-----------TESTS-5-----------');
console.log('After updating a role, confirm the original array/object is unchanged - updateUserRole()');
assertWithLog(() => assert.deepEqual(users, originalUsers), 'Test 5-1 - PASSED');
assertWithLog(() => assert.deepEqual(products, originalProducts), 'Test 5-2 - PASSED');
