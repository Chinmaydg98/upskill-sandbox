import { users, products, getActiveNames, getAffordableProducts, updateUserRole, countWords } from './transformations.js'

// Add automated checks

// Empty arrays - getActiveNames(), getAffordableProducts(), updateUserRole(), countWords()
console.log('-----------TESTS-1-----------');
console.log('Empty arrays - getActiveNames(), getAffordableProducts(), updateUserRole(), countWords()');
console.log(getActiveNames([]));
console.log(getAffordableProducts([], 10));
console.log(updateUserRole([], 1, 'HR'));
console.log(countWords([]));

// No matching user/product - getAffordableProducts(), updateUserRole()
console.log('-----------TESTS-2-----------');
console.log('No matching user/product - getAffordableProducts(), updateUserRole()');
console.log(getAffordableProducts(products, 1));
console.log(updateUserRole(users, 99, 'HR'));

// Updating an unknown userId - updateUserRole()
console.log('-----------TESTS-3-----------');
console.log('Updating an unknown userId - updateUserRole()');
console.log(updateUserRole(users, 69, 'CFO'));

// Repeated and unique words - countWords()
console.log('-----------TESTS-4-----------');
console.log('Repeated and unique words - countWords()');
console.log(countWords(['XYZ', 'XYZ', 'XYZ', 'XYZ', 'A', 'X', 'Y', 'XYZ', 'AC']));
console.log(countWords(['XYZ', 'XYZ', 'XYZ', 'XYZ']));
console.log(countWords(['XYZ', 'A', 'X', 'Y', 'AC']));

// After updating a role, confirm the original array/object is unchanged - updateUserRole()
console.log('-----------TESTS-5-----------');
console.log('After updating a role, confirm the original array/object is unchanged - updateUserRole()');
console.log(users);
console.log(products);
