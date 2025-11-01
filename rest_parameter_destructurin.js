// Rest Parameter + Destructuring
// 👉 Write a function that takes the first argument as title and the rest as authors:

printBook("JavaScript Mastery", "Aju", "Kiran", "Maya");
// Expected output: "Book: JavaScript Mastery | Authors: Aju, Kiran, Maya"

function printBook(title,...authors){

    console.log(`Book : ${title} | Authors : ${authors.join(" , ")}`);
}

