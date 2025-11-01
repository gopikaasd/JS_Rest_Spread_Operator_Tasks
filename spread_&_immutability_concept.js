// Spread & Immutability Concept
// 👉 Update Ravi’s score to 90 without modifying the original array:

const data = [
  { name: "Aju", score: 80 },
  { name: "Ravi", score: 70 }
];
// Expected: New array with Ravi's score = 90

console.log("Orginial Array is:",data);

const newArrayData=data.map(student => student.name ==="Ravi" ? {...student ,score:90} : student) ;

console.log("Updated Array is:",newArrayData);
