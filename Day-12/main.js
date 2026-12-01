// array - stores multiple values in a single variable
// array is a data structure that can hold more than one value at a time

let fruits = ["apple", "banana", "orange", "grape", "kiwi"];

// accessing elements of an array using index
// console.log(fruits[0])  // Output: apple
// console.log(fruits[1])  // Output: banana
// console.log(fruits[2])  // Output: orange
// console.log(fruits[3])  // Output: grape
// console.log(fruits[4])  // Output: kiwi

//updating elements of an array using index   
// fruits[0] = "pomegranate";
// console.log(fruits)

//adding extra property to an array using index

// fruits[5] = "mango";
// console.log(fruits)

// // deleting elements of an array using index
// delete fruits[0]
// console.log(fruits)

// // array methods 
// // push pop shift unshift 
// fruits.push("watermelon") // adds an element to the end of the array
// console.log(fruits)

// fruits.pop() // removes the last element from the array
// console.log(fruits)

// fruits.shift() // removes the first element from the array
// console.log(fruits)


// fruits.unshift("strawberry") // adds an element to the beginning of the array
// console.log(fruits)

// map and filter 
//map is used when you want to transform each element of an array and create a new array with the transformed values. It applies a function to each element of the array and returns a new array with the results.

// let number = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
// let result = number.map((num) => {
//     return num * num

// })
// console.log(result)

// let even = number.map((nums) => {
//     return nums % 2 == 0
// })
// console.log(even)

//create an array of 3 student with name and batch.display only the batch of student using map

//create an array of 3 products with name and pric.display the product whose price is above 2000

// function 
//function is a reusable block of code that performs a specific task.


// function without parameters 
function greeting() {
    console.log("Hello world !")
}
greeting()
greeting()
greeting()
greeting()

// function with parameters
function DisplayMsg(name) {
    console.log("Hello , " + name)
}
DisplayMsg("prabesh")
DisplayMsg("ranjeet")

// function with return value 
function sum(a, b) {
    return a + b

}
let results = sum(1, 2)
console.log("sum : " + results)


//write a function to display the largest among 2 numbers.

// a and b 
// a=10 b=15
// return a > b - false 


