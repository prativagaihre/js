
// let a =function(a){
//     console.log("Hello, " + a);
// }
// a("world");
// const b =function(h){ 
//     console.log("hello" + h);
// }  
// b(", World!");

 
// //first class( function
// function diff(a){
//     a();
// }
// function div(){
//     console.log("hello world");
// }
//     diff(div);

    

//     //find sum of two numbers using first class function.
// function sum(a){
//     a();
// }
// function add(){
//    let x=10;
//    let y=20;
//     console.log("sum of two numbers is " + (x+y));
// }   
// sum(add);

// //Arrow function
// const abc=()=>{
//     console.log("Hello");
// }
// abc();
// function d(params){
//     console.log("Hello")}

//     const function_solve=(parameters)=>{
//         console.log("solve");
//     };
//     function_solve("hello");

   

//     // find square of two numbers using arrow function.
//     const arrowfunction=()=>{
//         console.log("concerted");
//         console.log("multiple lines");
//     }
// arrowfunction();
//     const singlefunction=(a)=> console.log(a*a);
//     singlefunction(5); 

//     const cuberoot=(s,d)=>{
//         let c1=5*5*5;
//         let c2= d*d*d;
//         console.log(c1,c2);
//     };
//     cuberoot(2,3);

//     //scope chaining
//     let h=10
//     function outer(){
//         let i=20;
//         console.log("sum",h+i);
//     }
//     outer();

//     const call=(a)=>{
//         console.log(a());
//     }
//     const back=()=>{
//         return "hello world";
//     }
//     call(back);

    //find sum of two numbers using callback function
    const sum=(a,b,operation)=>{
        return operation(a,b);
    }
    const add=(x,y)=>{
        return x+y;
    }   

    const result= sum(10,20,add);
    console.log("Sum is: " + result); 
    
    
    //find square of a number using callback function
    const square=(a,operation)=>{
        return operation(a);
    }
    const sqr=(x)=>{
        return x*x;
    }   

    const res= square(10,sqr);
    console.log("Square is: " + res); 

    //function returning function

    // const returnFunction=()=>{
    //     return function greet(){
    //         console.log("Hello! Morning");
    //     }
    // }
    //  returnFunction()();

    function returnFunc(){
    return function greet(){
        console.log("Hello! Morning");  
    }
    }
    returnFunc()();

    // print hello jon! How are you? using callback function
    const hlw=(name,callback)=>{
        callback(name);
    }   
    const print=(n)=>{
       console.log(`Hello ${n}! How are you?`);
    }
    const message= hlw("Jon",print);
    console.log(message);



    
    
    



    


