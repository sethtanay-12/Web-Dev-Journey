// for (let i = 0 ; i <= 5 ; i++){
//     console.log("Hello");
// }

// // INFINITE LOOP (SHOULD NEVER USE)

// for (let j = 1 ; j >= 0 ; j++){
//     console.log("Hello");
// }


//while loop

let i = 1;

// while(i<=5){//run till i becomes 5
//     console.log("hello");
//     i++; 
// }


//DO while

// do{
//     console.log("pizza");
//     i++;
// } while(i<=5);


// for of loop (help to loop on string or array)
let str = "TANAY SETH"
let size = 0;
for(let val of str){
    console.log(val);
    size ++;
}

// for in loop (for objects and array)
const student = {
    name : "Tanay",
    age : 54,
    cgpa : 8.8,
    isPass : true
};

for(let i in student){// prints the value of the keys
    console.log(i);
}

// for each loop

const fruits = ["apple", "banana", "cherry"];

fruits.forEach((fruit) => {
  console.log(fruit);
});
// Output:
// apple
// banana
// cherry
