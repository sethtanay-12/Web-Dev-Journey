// DOM manipulation
/*
Selecting an element from HTML
Changing the text
Changing HTML
Changing the CSS
Changing the Attributes
Adding Event Listeners
*/


// let h1 = document.querySelector("h1");
// h1.textContent = "Hello World"; (changes the text content of h1)
// h1.innerHTML = "<i>Hi</>" (changes the inner HTML and it turns italic)
// h1.innerText = "Hello world" (changes the text content of h1)

// let a = document.querySelector("a");
// a.setAttribute("href" , "https://www.google.com") (Set the attribute value)
// console.log(a.getAttribute("href")); (it will get the value of the href attribute)
// a.removeAttribute("href") (removes the attribute value)

// let h1 = document.createElement("h1"); (creating a new tag/element)
// h1.textContent = "Hello World";
// document.body.prepend(h1) (prepend from the first of the body tah)
// document.body.append(h1) (append from the last of the body tag)

// let h1 = document.querySelector("h1");
// h1.remove(); (remove the element)

// let h1 = document.createElement("h1");
// h1.textContent = "hello4";
// document.querySelector("div").appendChild(h1); (div is a parent box and we will use append child/prepend child to append or prepend anya ttribute or element)

// let h1 = document.querySelector("h1");
// h1.style.color = "red"; (change the css style of any element via JS)

// let h1 = document.querySelector("h1");
// h1.classList.add("hehe"); (adds the class named hehe to the tag "h1")

// let h1 = document.querySelector("h1");
// h1.classList.add("hehe"); (removes the class named hehe to the tag "h1")