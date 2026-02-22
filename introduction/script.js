let a= 10;
if (a=="10"){
    console.log(true)
}
else{
    console.log(false)  
}

function checkwheatherodd(num){
    if(num%2==0){
        console.log(`The number ${num} is even`);
    }
    else if(num==0){
        console.log("The number is zero");
    }
    else{
        console.log("The number is odd");
    }
}
checkwheatherodd(10);

// wap to check eligibility to vote or not with following ages(10,18) using function.
function checkvotingeligibility(age){
    if(age>=18){
        console.log("You are eligible to vote");    
    }
    else{
        console.log("You are not eligible to vote");
    }
}
checkvotingeligibility(10);
checkvotingeligibility(18);

// wap to check eligibility to vote or not with following ages(10,18) using function expression.
const checkvotingeligibility2=function(age){
    if(age>=18){
        console.log("You are eligible to vote");
    }
    else{
        console.log("You are not eligible to vote");
    }
}
checkvotingeligibility2(10);
checkvotingeligibility2(18);

//Ternarty operator
let age=18;
let canvote=(age>=18) ? "You can vote" : "You cannot vote";
console.log(canvote);

//wap to check eligibility to vote or not with following ages(10,18) using switch case.
let userage=18;
switch(true){
    case (userage<18):
        console.log("You are not eligible to vote");
        break;
    case (userage==18):
        console.log("You are eligible to vote");
        break;
    case (userage>18):
        console.log("You are eligible to vote");
        break;
    default:
        console.log("Invalid age");
}
checkvotingeligibility(10);
checkvotingeligibility(18);

// Assignment: Make a calculator using switch case.
// Take input from the user
let num1 = parseFloat(prompt("Enter the first number:"));
let num2 = parseFloat(prompt("Enter the second number:"));
let operator = prompt("Enter the operator (+, -, *, /):");

let result;
switch (operator) {
    case "+":
        result = num1 + num2;
        break;
    case "-":
        result = num1 - num2;
        break;
    case "*":
        result = num1 * num2;
        break;
    case "/":
        if (num2 !== 0) {
            result = num1 / num2;
        } else {
            result = "Error! Division by zero.";
        }
        break;
    default:
        result = "Invalid operator!";
}

alert("The result is: " + result);



