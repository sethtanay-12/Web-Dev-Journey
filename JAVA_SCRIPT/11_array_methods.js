// map method (similar to foreach but also returns a new array as the result)
// arr.map(value,index,array) // we mostly dont use index and array we work on value most of the times

let nums = [35,2,4,62];

let newarr = nums.map((num)=>{ // map will return a new arr
    console.log(num**2);
});

// filter method (creates a new array in which all the true elemets for a condition is stored)

let newArr = nums.filter((num)=>{
    return num%2 === 0;
});

console.log(newArr); // all the true value will be printed  


// Reduce method (reduces the array into a single value, for tasks like average etc)

const output = nums.reduce((result , current) =>{ // the single value will be help out the variable
    return result+current;
});

