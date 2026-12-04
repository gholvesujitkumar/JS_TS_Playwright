// 1. A function can change the same object.
const user = { name: "Sam" };

function changeName(reference) {
    reference.name = "Alex";
}

changeName(user);
console.log(user.name); // Alex
// JavaScript passes a copy of the reference, so both can reach the same object.

// 2. Spread makes a shallow copy: nested objects are still shared.
const original = { name: "Mia", address: { city: "Paris" } };
const shallowCopy = { ...original };

shallowCopy.name = "Ava";
shallowCopy.address.city = "Rome";

console.log(original.name); // Mia: the top-level name is separate
console.log(original.address.city); // Rome: the nested address is shared

// 3. structuredClone makes a deep copy, including nested objects.
const deepOriginal = { name: "Noah", address: { city: "Tokyo" } };
const deepCopy = structuredClone(deepOriginal);

deepCopy.address.city = "Osaka";

console.log(deepOriginal.address.city); // Tokyo: unchanged
console.log(deepCopy.address.city); // Osaka