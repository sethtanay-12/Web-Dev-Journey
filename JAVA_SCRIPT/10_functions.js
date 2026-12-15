function myfunction(message){
    console.log(message);
}


myfunction("hello"); // prints hello


function sum(x,y){
    let sum = x+y;
    return sum;
}


console.log(sum(3,5))


//Arrow funtion (copact version)

const arrowsum = (s,f) => {
    return s+f;
}


console.log(arrowsum(5,4))


// Higher order functins/methods (funtions using callback, a funtion passed as an argument in a diff function)
//for each loop


let nums = [2,3,4,5,6];

nums.forEach((num) => {
    console.log(num*num);
}) 

//or

let calcsquare = (num) => {
    console.log(num*num);
}

nums.forEach(calcsquare); // calc square will not take any arguments because its already called for the array nums and have the inputs
