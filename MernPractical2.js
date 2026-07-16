2. Core JavaScript Concepts for MERN
a. Create functions and call them with parameters.
  function calculateSalary(name, basicSalary){
let bonus = 5000;
let totalSalary = basicSalary + bonus;
console.log("Employee name:", name);
console.log("Basic Salary:", basicSalary);
console.log("Bonus:", bonus);
console.log("Total Salary:", totalSalary);
console.log("Soham Acharekar T001");
}
calculateSalary("Soham",20000);practical2a.js
function generateBill(product, quantity, price)
{
let total = quantity * price;
let bill = total + (total * 0.09);
console.log("Product:", product);
console.log("Quantity:", quantity);

console.log("QPrice per item:", price);
console.log("total bill", bill);
console.log("Soham Acharekar T001");
}
generateBill("laptop",2,50000)
b. Work with arrays and objects in JavaScript.
  //arrays
let fruits = ["Apple","Mango","Banana"];
//object
let student = {
name: "Soham",
age: "21",
city: "Mumbai"
};
console.log("Fruits:", fruits);
console.log("Second Fruits:", fruits[1]);
console.log("Student Name:", student.name);
console.log("Student Age:", student.age);
console.log("Student City:", student.city);
console.log("Soham Acharekar T001")
c. Demonstrate use of arrow functions.
  // Arrow Function

let add = (a,b) =>{
return a+b;
}
let sub = (a,b) =>{
return a-b;
}
let mul = (a,b) =>{
return a*b;
}
let div = (a,b) =>{
return a/b;
}
console.log("Sum",add(10,20));
console.log("subtraction",sub(10,20));
console.log("Multiplication",mul(10,20));
console.log("Division",div(10,20));
console.log("Soham Acharekar T001")
d. Write a program using array methods (map, filter, reduce).
  let number = [10,20,30,40,50];
//map()
let doubled = number.map(num => num * 2);
//filter()
let greater25= number.filter(num => num > 25);
//reduce
let total = number.reduce((sum, num) => sum + num,0);
console.log("original array :", number);
console.log("Map :", doubled);
console.log("Filter :", greater25);
console.log("Reduce", total);
console.log("Soham Acharekar T001");
e. Create a program that manipulates objects and displays output.
  //1. Creating and object
let student = {
name: "Soham",
rollNo: 001,
marks: 85
};
console.log("original Object :");
console.log(student);
//2. Accessing Properties
console.log("\nAccessing Properties :");
console.log("Name", student.name);
console.log("Marks",student.marks);
//3. Updating a property
student.marks = 90;
console.log("\nAfter Updating a property")
console.log(student);
//4. Adding a new property
student.city = "Mumbai";
console.log("\n After Adding a new property")
console.log(student);
//5. Deleting a property
delete student.rollNo;
console.log("\n After Deleting a property")
console.log(student);
console.log("Soham Acharekar T001")
f. Implement a small JavaScript program combining functions, arrays,
and objects.
  //Array of object
let student = [
{
rollNo:101,
name:"Rahul",
marks: 85
},
{
rollNo:102,
name:"Varun",
marks: 90
},
{
rollNo:103,
name:"Amit",
marks: 90
},
];
//Functions to display student details
function display(s)
{

console.log("Student Details");
console.log(`---------------`);
for (let stud of s)
{
console.log(`roll No :${stud.rollNo}`);
console.log(`Name :${stud.name}`);
console.log(`Marks :${stud.marks}`);
console.log(`---------------`);
}
}
//function call
display(student);
console.log("Soham Acharekar T001")
