
// We have an embedded script, but we don't want it to run until 
// after the page has loaded. We can just put the script at the bottom of the <body>

// javascript to alter the behavior of this page
// click on the 'click' id to change <p> content

// Get object references for the elements we need from the HTML document
const clickme = document.getElementById("clickme"); // the <h1>
const paragraph = document.querySelector("p"); // the (first) <p>

// We'll be needing some different text to replace the lorem ipsum
// Let's get it from the user... after a couple of seconds
let userText
setTimeout(() => {userText = prompt("What should the webpage say?")}, 2000)

// the .addEventListener() method takes 2 args: event, callback fn
// (A function that runs in response to an event is known as a handler)
// several events could happen to an element. we'll listen for a click
// notice: no parenthesis on the callback's name
clickme.addEventListener("click", handleClick)

// Define the fn to handle the click event
// change the p text by setting the .textContent() property
function handleClick() {
    console.log("User Says, ", userText)
    paragraph.textContent = userText;
}