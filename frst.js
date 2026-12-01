const students = [
    { id: 1, name: "Alice", age: 22, grade: "A", enrolled: true },
    { id: 2, name: "Bob", age: 24, grade: "B", enrolled: false },
    { id: 3, name: "Charlie", age: 21, grade: "A", enrolled: true },
    { id: 4, name: "David", age: 23, grade: "C", enrolled: true },
    { id: 5, name: "Eva", age: 25, grade: "B", enrolled: false }
];
//    1. Print all student names.
console.log("------------------------------------------");

students.forEach(student => console.log(student.name));

//2. Print all students who are currently enrolled.
console.log("------------------------------------------");

console.log(students.filter(student => student.enrolled === true));

//3. Find the grade of the student with the name "David".
console.log("------------------------------------------");

console.log(students.find(s => s.name === "David").grade);

//4.Create a function to add a new student to the list.
console.log("------------------------------------------");

students.push({
    id: 6,
    name: 'diya',
    age: 24,
    grade: 'B',
    enrolled: true
})
console.log(students);

//7. List all students whose grade is "A".
console.log("------------------------------------------");

console.log(students.filter(student => student.grade === "A"));

//8. Calculate the average age of all enrolled students.
console.log("------------------------------------------");

let enrolled = students.filter(s => s.enrolled == true)
let sum = 0
enrolled.forEach(s => sum = sum + s.age)
console.log(sum / enrolled.length);