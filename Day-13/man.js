// operators are symbols that perform operations on variables and values. For example, the addition operator (+) adds two values together.

// arithmetical operators 
// + (addition), - (subtraction), * (multiplication), / (division), % (modulus)

console.log(10 + 10)  //output 20 
console.log(10 - 10)  //output 0

console.log(10 + "10")  //output 1010
console.log(10 - "10")  //output 0 

console.log(10 % 10)   //remainder = 0

console.log("ajay" + "sir")  // + string operator 

//logical operators
// && (and), || (or), ! (not)

console.log(true && true)  //returns true
console.log(true && false)  //returns false 
console.log(false && false)  //returns false

console.log("------")

console.log("Logical OR")
console.log(true || true)  //returns true
console.log(true || false)  //returns true 
console.log(false || false)  //returns false    
console.log(false || true)  //returns true   

console.log("------")
console.log("Logical NOT")
console.log(!true)   //returns false
console.log(!false)  //returns true


//assignments operators
// = (assign), += (add and assign), -= (subtract and assign), *= (multiply and assign), /= (divide and assign)


console.log("------")

let num = 10
num += 10
num *= 11   //num=num+11
console.log(num)  //output 220

//comparison operators - operators used to compare values between variables. The result of a comparison is always a boolean value: true or false.

// == (equal to), === (equal value and equal type), != (not equal), !== (not equal value or not equal type), > (greater than), < (less than), >= (greater than or equal to), <= (less than or equal to) 


console.log("------")
console.log(10 == 11)
console.log(10 == 10)
console.log(10 == "10")  //== only checks for value not type  - true

console.log("===")
console.log(10 === "10")   // false - data type doesnot match

//increment and decrement operators
// ++ (increment), -- (decrement)


console.log("------")
let number = 11
number--
console.log(number)


// ternary operators 
// condition ? "true" : "false"  //if condition is true then it will return true else false

let age = 19
let result = age > 18 ? "Isadult" : "Is not adult"  //output Is adult

console.log(result)


//wap to create a function deposit and withdraw and display the balance when user adds or withdraw amount.

console.log("------")


let balance = 10000
function deposit(amount) {
    balance += amount
    console.log("Balance after deposit: " + balance)
}
function withdraw(amount) {
    balance -= amount
    console.log("Balance after withdraw: " + balance)
}

deposit(5000)  //returns Balance after deposit: 15000
withdraw(2000)  //returns Balance after withdraw: 13000
withdraw(2000)  //returns Balance after withdraw: 11000