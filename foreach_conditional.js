
// forEach + Conditional
// 👉 Print all names only if score > 70:

const students = [
  { name: "Aju", score: 80 },
  { name: "Ravi", score: 60 },
  { name: "Maya", score: 75 }
];

students.forEach((student)=>{
    if(student.score >70)
    {
        console.log(student.name);
    }
 
});