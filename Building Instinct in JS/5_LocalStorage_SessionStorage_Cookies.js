// // LOCAL STORAGE

// localStorage.setItem("name" , "Tanay") // to set the value in the storage
// let val = localStorage.getItem("name") // to fetch the item 
// localStorage.setItem("name" , "Gopal")//this will update/overrite the previously saved value of the key "name"
// localStorage.removeItem("name") // to remove/delete thee item from the storage

// Session Storage

// sessionStorage.setItem("name" , "Tanay") // to set the value in the storage
// let val = sessionStorage.getItem("name") // to fetch the item 
// sessionStorage.setItem("name" , "Gopal")//this will update/overrite the previously saved value of the key "name"
// sessionStorage.removeItem("name") // to remove/delete thee item from the storage

//Cookies

// document.cookie = "email=gopal@gmail.com"

// JOSN.Stringify (makes strings of other data types so we can store in local storage)

// localStorage.setItem("friends" , JSON.stringify(["Tanay","Animesh","Tushar"])) //set a non string item as a string
// let val = localStorage.getItem("friends") // get the string
// let valfinal = JSON.parse(val) // retreive into the natural form

// console.log(valfinal)