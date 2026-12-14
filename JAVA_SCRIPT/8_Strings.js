// Sequence of characters to represent a text

let str = "Pizza";
let length = str.length; 

console.log(length); // gives the lenth of the string

console.log(str[0]); // per index we can iterate


// Template Literals

let sentence = `This is a template literal` // let us write everything in one single string for example :

const student = {
    name : "Tanay",
    age : 54,
    cgpa : 8.8,
    isPass : true
};

console.log(`Name of the candidate is ${student.name} and his age is ${student.age}`);

//in the curly braces we can also write expressions like 1+2+3 or etc
// /n gives us a new line, /t gives a tab space (both the /t,/n are considered as 1 length)


//string methods (these methods never change the orignal value of the strings, after the method called it will always amke a new string with a new value)
//strings are immutable (cannot be changed)
let name = "tanay";
console.log(name.toUpperCase())  
let food = "PIZZA"
console.log(food.toLowerCase())
let place = "           the usa"        ;
console.log(place.trim()) // remove white spaces at start or end not in the middle

let number = "01234567";
console.log(number.slice(1,6)); // end will be not included

console.log(name.concat(food)); // concatination

console.log(name.replace("t" , "2")); //replace the first it gets
console.log(name.replaceALL("a","y")); // replace all possible 

// if we try to do name[] = "y" taht will be wrong because strings are immutable, weather amke a new string and make the change or sue the replace function