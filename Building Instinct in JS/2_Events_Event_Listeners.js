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