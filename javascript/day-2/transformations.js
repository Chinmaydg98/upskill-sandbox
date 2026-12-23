// Sample data
export const users = [
  { id: 1, name: "Asha", active: true, role: "developer" },
  { id: 2, name: "Sam", active: false, role: "tester" },
  { id: 3, name: "Lee", active: true, role: "designer" },
];

export const products = [
  { name: "Notebook", price: 4 },
  { name: "Keyboard", price: 45 },
  { name: "Pen", price: 2 },
];

// Return only active users' names, in their original order.
export function getActiveNames(users) {
    return users.filter(x => x.active).toSorted((x, y) => x.id - y.id);
}
// console.log(getActiveNames(users));
// console.log(users);

// Return a new array of products costing less than maxPrice.
export function getAffordableProducts(products, maxPrice) {
    return products.filter(x => x.price < maxPrice);
}
// console.log(getAffordableProducts(products, 10));
// console.log(products);

// Return a new array with the given user's role updated.
// Leave the original users array and objects unchanged.
export function updateUserRole(users, userId, newRole) {
    const user = users.find(x => x.id == userId);

    if (user != null){
        let userCopy = structuredClone(user);
        userCopy.role = newRole;
        return [ userCopy ];
    }
    else
        return [];
}
// console.log(updateUserRole(users, 1, 'Senior developer'));
// console.log(users);

// Return a frequency-count object for the strings in words.
// Example: ["js", "react", "js"] -> { js: 2, react: 1 }
export function countWords(words) {
    const distinctWords = [ ...new Set(words) ];
    return distinctWords.map( x => { return { word: x, occurence: words.filter( y => y == x ).length } });
}
// console.log(["js", "react", "js"]);
// console.log(countWords(["js", "react", "js"]));
