// 👉 Given nested data, return all subject names where marks > 60:

const students = [
  { name: "Aju", subjects: [{ name: "Math", marks: 75 }, { name: "English", marks: 40 }] },
  { name: "Ravi", subjects: [{ name: "Math", marks: 65 }, { name: "English", marks: 80 }] }
];
// Expected: ["Math", "Math", "English"]

//FlatMap is used for array of arrays is converted into single array

const results = students.flatMap(student => 
  student.subjects
    .filter(subject => subject.marks > 60)
    .map(subject => subject.name)
);

console.log(results);



