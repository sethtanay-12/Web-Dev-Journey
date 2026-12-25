// setTimeout(() => {
//     console.log("HELLO")
// }, 1000);// time in milliseconds so 1000ms is 1s

// setInterval(() => {
//     console.log("HELLO");
// }, 5000) // will repeat every 5 sec

// let tm = setTimeout(() => {
//     console.log("HELLO")
// }, 5000);
// clearTimeout(tm)// will clear the timeout, always pass the variable in which the timout is saved/ same for interval - clearInterval


// Practice- Download bar

let count = 0;
let progress = document.querySelector("#progress")
let Downloadtxt = document.querySelector("#download")
let progressper = document.querySelector("#percentage")


let int = setInterval(() => { //setInterval used because we need to repeat the same peice of code 
    if(count <= 99){
        count++;
        progress.style.width = `${count}%`
        progressper.textContent = `${count}`
    }
    else{
        Downloadtxt.textContent = "Downloaded"
    }
}, 30)