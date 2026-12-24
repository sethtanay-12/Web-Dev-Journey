// let sentence = document.querySelector("p");
// sentence.addEventListener("click" , function () {
//     sentence.style.color = "red";
// }); (to add a event listener)


// let sentence = document.querySelector("p");

// const stylecolor = () => {
//     sentence.style.color = "green";
// }

// sentence.addEventListener("click" , stylecolor);
// sentence.removeEventListener("click" , stylecolor); (removal of an event listener)
// always the reference of the funtion should be same in the add & remove method


// let inp = document.querySelector("input");
// inp.addEventListener("input" , function (e){ //e is an event object
//     console.log(e.data) // access the input and prints them single
// })

// let inp = document.querySelector("input");

// inp.addEventListener("input", function (e) {
//     console.log(e.target.value);  // prints the input as a whole sentence in the log not single
// }); 

// let val = document.querySelector("h1")
// window.addEventListener("keydown" , function (e) {
//     val.innerText = e.key;
// }) (event listener from the window itself)


// let click = document.querySelector("#fakebtn");
// let fileinp = document.querySelector("#fileinp")

// click.addEventListener("click" , () => {
//     fileinp.click(); (we can click the input tag without clicking on it directly)
// })


// Event Bubbling


// let nav = document.querySelector("#nav");

// nav.addEventListener("click" , function(){
//     alert("Clicked")
// }) (even if click the childs for eg the <a> or the <button> tag then also the event of the parent will be raised if ther eis no event listner to the child)

// Event capturing

// let a = document.querySelector("#a")

// let b = document.querySelector("#b")

// let c = document.querySelector("#c")

// let btn = document.querySelector("button")

// btn.addEventListener("click" , function () {
//     console.log("Button clicked")
// })


// c.addEventListener("click" , function () {
//     console.log("c clicked")
// })


// b.addEventListener("click" , function () {
//     console.log("b clicked")
// })


// a.addEventListener("click" , function () {
//     console.log("a clicked")
// }, true) (we just add true here)

