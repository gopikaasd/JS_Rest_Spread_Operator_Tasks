// map + filter combo
// 👉 From this array, get only names of students who passed (score ≥ 60):

const students = [
    { name: "Aju", score: 80 },
    { name: "Ravi", score: 45 },
    { name: "Maya", score: 70 }
];
// Expected: ["Aju", "Maya"]

const passedStudents = students.filter(student => student.score >= 60)
                               .map(student => student.name);
console.log(passedStudents);
                               