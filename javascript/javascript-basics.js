// 1. Return "Name: [name], Role: [role]"
function formatUser(user) {
    return `Name: ${user.name}, Role: ${user.role}`
}
console.log(formatUser({ name: "Asha", role: "Engineer" }));

// 2. Return names of users whose active property is true
function activeNames(users) {
    return users.filter(x => x.active);
}
console.log(activeNames([ { name: "Asha", role: "Engineer", active: false }, { name: "Amit", role: "HR", active: true } ]));

// 3. Merge two arrays without mutating either
function mergeTeams(primary, secondary) {
    return [ ...primary, ...secondary];
}
console.log(['Team1-Player1', 'Team1-Player2', 'Team1-Player3'], ['Team2-Player1','Team2-Player2','Team2-Player3']);

// 4. Return a new object containing person plus an `isAdult` boolean
function describePerson(person) {
    const newObject = {
        ...person,
        isAdult: true
    }
    return newObject;
}
console.log(describePerson({ name: "Asha", role: "Engineer", active: false }));
