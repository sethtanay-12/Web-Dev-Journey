/* 
1. var = Variable that can be re declared & updated . A global scope variable.
2. let = Variable that cannot be re declared but can be updated . A block scope variable.
3. const = Variable that cannot be re declared or updated . A block scope variable.

We cannot directly declare variables. We use these keywords to specify them in js.

*/

let name = "Tony Stark";
// let name = "Hulk" // wrong, using let we cannot redeclare
name = "Hulk"; // but we can update

const PI = 3.14;

// const PI = 33; wrong, const cant be redeclared or updated 
// PI = 5.24; wrong, const cant be redeclared or updated

var game = "Hogwards Legacy";
game = "COD" // can be updated
var game = "RDR"; // can be re declared


console.log(name);