const student = {
    name : "Tanay",
    age : 54,
    cgpa : 8.8,
    isPass : true
};

console.log(student.age);
console.log(student["age"]);

student.age = student.age + 1;// even if const cannot be re defined but here in object the key can be because changing one key change the whole object.
console.log(student.age);

//let us save a block of data in one go for one type of variable depending on the use case.
/* 
the values per key can be accesed bye two ways:

obj.key;
or
obj["key"];

*/