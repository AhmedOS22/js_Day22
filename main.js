/*
  DOM [CSS]
  - style
  - cssText
  - removeProperty(propertyName) [Inline, Stylesheet]
  - setProperty(propertyName, value, priority)
*/

// let myElement = document.getElementById("my-div");

// myElement.style.fontWeight = "bold";

// myElement.style.cssText = "color : blue ; font-size : 20px"

// myElement.style.setProperty("font-size","40px")

// myElement.style.removeProperty("color")

// document.styleSheets[0].cssRules[0].style.removeProperty("color")

// document.styleSheets[0].cssRules[0].style.setProperty("background-color","red")

/*
  DOM [Deal With Elements]
  - before [Element || String]
  - after [Element || String]
  - append [Element || String]
  - prepend [Element || String]
  - remove
*/

// let myElement = document.getElementById("my-div")
// let createElmente = document.createElement("p")

// myElement.before("Ahmed")
// myElement.after("Ahmed")
// myElement.before(createElmente)
// myElement.after(createElmente)

// myElement.append("Ahmed")
// myElement.prepend("Ahmed")
// myElement.append(createElmente)
// myElement.prepend(createElmente)

// myElement.remove()
// createElmente.remove()

/*
  DOM [Traversing]
  - nextSibling
  - previousSibling
  - nextElementSibling
  - previousElementSibling
  - parentElement
*/

// let myElement = document.getElementsByClassName("two")[0]

// console.log(myElement.nextSibling)
// console.log(myElement.nextElementSibling)

// console.log(myElement.previousSibling)
// console.log(myElement.previousElementSibling)

// console.log(myElement.parentElement)

// myElement.onclick = function (){
//     myElement.parentElement.remove()
// }

/*
  DOM [Add Event Listener]
  - addEventListener
  - Use Without On
  - Attach Multiple Events
  - Error Test

  Search
  - Capture & Bubbling JavaScript
  - removeEventListener
*/

// let myElement = document.querySelector("div")

// myElement.onclick = one
// myElement.onclick = two

// function one (){
//   console.log("Message From OnClick 1")
// }
// function two (){
//   console.log("Message From OnClick 2")
// }

// myElement.addEventListener("click" , function (){
//   console.log("Message From OnClick Event")
// })

// myElement.addEventListener("click",one)
// myElement.addEventListener("click",two)

myElement.onclick = function(){
  let newp = myElement.cloneNode(true)
  newp.className = "clone"
  document.body.appendChild(newp)
}

// let clone = document.getElementsByClassName("clone")

// clone.onclick = function (){
//   console.log("Iam Cloned")
// }

document.addEventListener("click" , function(e){
  if(e.target.className === 'clone'){
    console.log("Iam Cloned")
  }
})