//Event is an action that occurs when an element like button is clicked.Example : submitting form, clicking button etc

// function sayHello(){
//     alert("hello world")
//     console.log("Welcome to coding")
// }

// using dom 
// let element = document.getElementById("btn")
// element.onclick = function () {
//     alert("hello world!")
// }

// using addEventListener
let element = document.getElementById("btn")
element.addEventListener("dblclick", function () {
    alert("Hello world")

})


// 1. Increase the cart quantitiy when the user clicks the button add to cart .
 
//Cart : 0 when user clicks button Cart:1

// 2. Display a welcome message when the user clicks login.