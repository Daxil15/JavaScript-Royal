//   types of scope 
// 1- globle scope
// 2- block scope

/*
{
    example of block
}
*/

var x = 100
console.log("Value of x: ",x)
let p = 200
console.log("value of p: ",p)

{
    console.log("value of p : ",p)
}

{
    let c= 90
    console.log("value of log: ",c)
}
// console.log("vale of c: ",c)// error

const pi = 3.14
console.log("value of pi: ",pi)
{
    const n = 4
    console.log("value of pi: ",pi)
    console.log("Value of n: ",n)
}