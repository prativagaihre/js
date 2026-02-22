// //normal function
// function function1()
// {

// }
// //arrow function (ES6 feature)
// const function2=()=>{
    
// }
// // lets take an exampale of callback
// function parentfunction (callback){
//     callback();
    
// }
// // calling parentfunction
// parentfunction(()=>{
//     console.log('this is callback function in arrow function syntax')
// })
// Array.map(()=>{

// })






//create a hof function called calculator and perform multiple operation
// based on the callback function
//higher order function

function calculator(a, b, operation) {
    return operation(a, b);
}
const add = (x, y) => x + y;        
const subtract = (x, y) => x - y;
const multiply = (x, y) => x * y;
const divide = (x, y) => x / y;

console.log("Addition: " + calculator(10, 5, add));
console.log("Subtraction: " + calculator(10, 5, subtract));
console.log("Multiplication: " + calculator(10, 5, multiply));
console.log("Division: " + calculator(10, 5, divide));




