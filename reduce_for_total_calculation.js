// Reduce for Total Calculation
// 👉 Find the total price of all items:

const cart = [100, 200, 50, 150];
// Expected: 500

const totalPrice=cart.reduce((sum ,currentValue)=>{
    return sum+currentValue;
});

console.log(totalPrice);