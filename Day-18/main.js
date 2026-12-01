// function sayhello(){
//     alert('Hello world')
// }


// using dom 
// let ele = document.getElementById("btn")
// ele.onclick = function sayhello() {
//     alert('Hello world')
// }


// using addEventListener (maximum in use) 
// click events 
// let ele=document.getElementById("btn")
// ele.addEventListener('dblclick',function(){
//     alert("Hello ajay sir")

// })

// keyboard event 
let ele=document.getElementById("inputele")
ele.addEventListener("keydown",function(event){
    console.log(event.key)

})

// event object - object that contains information of an event.