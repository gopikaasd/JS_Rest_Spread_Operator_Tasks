
// Map Transformation
// 👉 Given this array of products, create a new array containing only product names:

const products = [
  { name: "Phone", price: 1000 },
  { name: "Laptop", price: 3000 }
];
// Expected: ["Phone", "Laptop"]

const productNames=products.map(product => product.name);
console.log(productNames);