// Array is a linear collection of elements 


let arr = [21,54,23,65];

// console.log(arr);
// console.log(arr.length) // property

// console.log(arr[2]) // 23

// arr[0] = 66 // 21 will be 66, possible in array


// //iteration


// for(let i = 0 ; i<arr.lenth ; i++){
//     console.log(arr[i]);
// }



// Methods in array


let food = ["potato" , "apple" , "chips"];
let name = ["tanay" , "shubham" , "alok"]

food.push("tomato"); // push at end
food.pop(); //pop at end

console.log(food.toString()); // converts the array into a string

let new_arr = food.concat(name); // concats 2 arrays, we can add more using ',' in the function params
console.log(new_arr);

food.unshift("ginger"); // push from start
food.shift(); // pop from start

food.slice(0,3) // potato and apple would be there, the ending index is ignored
food.splice(2,2,"babycorn","pastry")//takes the starting index,deletes 2 index including it,add babycorn and pastry in place of that
