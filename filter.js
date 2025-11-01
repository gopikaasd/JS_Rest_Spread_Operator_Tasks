
// Using filter
// 👉 Return only the even numbers:

const nums = [1, 2, 3, 4, 5, 6];
// Expected: [2, 4, 6]

const evenNumbers = nums.filter(function (number) {
    return number % 2 === 0;
});
console.log(evenNumbers);
