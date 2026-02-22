// create an array
// create a function that tasks an array
// as an argument and modifies it
function modifyArray(arr) {
    arr[0] = "number changed to string";
}   
let arr =[10,20,30];
console.log(arr);
modifyArray(arr);
console.log(arr);


function changenormalvariable(a){
    a[0]= 'random value'
    console.log("inside function"+a);
}
let a =[10,20,30];
console.log(a);
changenormalvariable(a);
console.log(a);







