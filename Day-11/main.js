// console.log("kripa") 

// variable declaration 
// let ,const and var keywords 


//In let keyword, we cannot redeclare the variable with same name but we can reassign the value to the variable
// let names = "kripa"
// names = "ajay sir"
// console.log(typeof names)


//In const keyword, we cannot redeclare the variable with same name nor we can reassign the value to the variable
// const pi = 3.14
// // pi = 3
// console.log(pi)


//In var keyword, we can redeclare the variable with same name and we can also reassign the value to the variable .It is an older method of declaring the variable.


// //Not recommended in modern javascript
// var salary = 30000
// var salary = 40000
// console.log(typeof salary)

// data types 
// a.primitive data types - stores single value. 
// number , string , boolean and undefined 
// b.non primitive data types 
//object , arrays and functions


// let isloggedIN = false
// console.log(typeof isloggedIN)

// let age = 20;
// console.log(age)



// object is a non primitive data type that stores data in key value pair.
let student = {
    name: "kripa",
    faculty: "csit",
    batch: 2082

}

//accessing specific data from an object
console.log(student.faculty)   //kripa

//update
student.name = "Prabesh"
console.log(student)

// adding extra property in object 
student.email = "prabesh123@gmail.com"
console.log(student)

//deleting the data from an object
delete student.batch
console.log(student)

//create an object of a user with info like name,address,maritalStatus,profession and email.Also add city and ward no inside address