// Rest in Functions
// 👉 Create a function sumAll() that accepts any number of numbers and returns their total using the rest operator.

function sumAll(...numbers) {
    let total = 0;
    for (let i = 0; i < numbers.length; i++) {
        total = total + numbers[i];
    }
    return total;
}
let result = sumAll(10, 22,38,49,55.5,68.3);
console.log(result);
