
// Filter Logic
// 👉 From this array of students, filter out those who failed (score < 50):

const students = [
  { name: "Aju", score: 80 },
  { name: "Kiran", score: 45 },
  { name: "Maya", score: 60 }
];
// Expected: [{ name: "Aju", score: 80 }, { name: "Maya", score: 60 }]

const passedStudents = students.filter(student => student.score > 50);

console.log(passedStudents);