// Object Spread
// 👉 Create a new user object with an added country field using the spread operator:

const user = { name: "Aju", age: 24 };
// Expected: { name: "Aju", age: 24, country: "India" }

const updateUser={...user,country:"India"};
console.log(updateUser);