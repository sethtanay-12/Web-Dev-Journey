// Selecting elements with id (we use id when we need element to be unique and do not share common styling params)

let heading = document.getElementById("myid") // will return the value of the element
console.dir(heading) // we will use dir when dealing with objects, used to save

// Selecting elements on the basis of class (we use class when we need to group elements which will share the same style)

let headings = document.getElementByClassName("heading-class") // will return a HTML collection , a type of array
console.dir(headings)
console.log(headings)


// selecting elements on the basis of tag names (all headers,buttons etc)

let tags = document.getElementsByTagName("p") // paragraphs
console.dir(tags) // save


// Query selector


let firstEL = document.querySelector("tag|myclass|myid") // we can write whatever and it will auto detect, returns first element
let allEl = document.querySelectorAll("tag|myclass|myid")// same but returns all the elements as a node list


/*
Properties:
1. firstEL.tagName (returns the tag name of the element)
2. firstEL.innerText (returns the text elements of the node as well as its children nodes too)(string)
3. firstEL.innerHTML (rturns the text elements as well as the tags of the parent node and the children node)(string)
4. firstEL.innerText = "abcd" (replaces all the current elements with this, without changing the actual code)
5. firstEL.innerHTML = "<i>abcd<i>" (replaces all the current elements with tags of our own choice, without changing the actual code)
6. firstEL.textContent = (returns the text elements of the node as well as its children nodes even it is hidden, style = "visibility: hidden")
*/






// Attributes 

/* let div being the element we need to get info about
1. div.getAttribute("id") (returns the id of the element of choice)
2. div.setAttribute("id", "newid")
3. div.style (return the style of the element)
4. div.style.backgroundColor = "red" (we cna directly change the style of an element directly from js)
*/

// Insert Elements

let newBtn = document.createElement("button") // to create a new button or any tag we wish to
newBtn.innerText = "Click me!" // made the button say "Click me!"

let div = document.querySelector("div");
div.append(newBtn); // append adds the tag to the end of the element if we see as a tree
div.prepend(newBtn); // adds the tag to the front of the element if we see as a tree
div.before(newBtn); // outside but just before the choosen element
div.after(newBtn); // outside but just after the choosen element

div.remove // remove the element
