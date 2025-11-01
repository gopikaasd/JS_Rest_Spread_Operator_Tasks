// Spread in Arrays
// 👉 Combine these two arrays using the spread operator:

const fruits = ["apple", "banana"];
const moreFruits = ["mango", "orange"];
// Expected: ["apple", "banana", "mango", "orange"]


const combineFruits=[...fruits,...moreFruits];

console.log(combineFruits);