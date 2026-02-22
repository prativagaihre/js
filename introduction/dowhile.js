// const password = "admin";
// do{
//     const userInput = prompt("Enter the password: ");
//     if(userInput == password){
//         alert("Access granted!");
//       break;
//     }   
//     else{
//         alert("Wrong");
        
//     }
// }while(true);

// let count = 1;  

/*
menu-driven program to perform
1.sayhelloo
2.saygoodbye
3.exit
*/
//The program should repeat until the user chooses Exit.

do{
   let choice = parseInt(prompt("Menu:\n1. Say Hello\n2. Say bye\n3. Exit\nEnter your choice: ")); 
    switch(choice){
        case 1:
            alert("Hello!");
            break;
            
        case 2:
            alert("Goodbye!");
            break;
        case 3:
            alert("Exiting...");
            break;
        default:
            alert("Invalid choice. Please try again.");
    }   
}while(choice !== 3);




