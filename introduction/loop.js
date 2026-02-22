// // for each
// const fruits = ['apple', 'banana', 'cherry'];

// fruits.forEach((fruit)=>{
//     console.log(fruit);
// }); 
//     console.log("\n");


// // for of
// for(let fruit of fruits){
//     console.log(fruit);
// }

// // calculate and print the square of each number 
// const numbers = [2,4,6];

// numbers.forEach((number)=>{
//     console.log(number*number);
// }); 


// const upper=[];
// fruits.forEach((fruit)=>{
//     upper.push(fruit.toUpperCase());
// }); 
// console.log(upper);

// loop to print even numbers from 1 to 10
for(let i=1;i<=20;i++){
    
        console.log(i);
    
}

// ask the user to enter a number and print its multiplication table up to 10
const num = parseInt(prompt("Enter a number: "));

function multiplicationTable(){

console.log(`Multiplication table of ${num}:`);
for(let i=1;i<=10;i++){
    // alert(`${num} x ${i} = ${num*i}`);
    document.getElementById("table").innerHTML += `${num} x ${i} = ${num*i}<br>`;
}

}

