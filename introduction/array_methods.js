

    

    //arr.join()
    // let fruits= ["apple","banana","grapes"];
    // console.log(fruits.join("-"));
     
    // //arr.reverse()
    // let arr =[1,2,3,4,5];
    // console.log(arr.reverse());

    // //arr.sort()
    // let arr1 =[5,4,3,2,1];
    // console.log(arr1.sort());
    


    // //first declare an array
    // const arr=[3,7,2,0,5,8];
    // //map method
    // const newArray= arr.map((num)=>{
    //     return num*10;
    // })
    // console.log(newArray);

    //create an array of names such as ["john","gill","joseph""]
    //use map method to convert all the names to uppercase

    const names = ["john","gill","joseph"];
    const upperCaseNames = names.map((name)=>{
        return name.toUpperCase();
    })
    console.log(upperCaseNames);

    //filter method
    const numbers = [10,15,20,25,30,35,40];
    const filteredNumbers = numbers.filter((num)=>{
        return num>25;
    })
    console.log(filteredNumbers);

    // filter out the product whose price is less than 1000
    const products = [
        {name:"laptop", price:1500},
        {name:"phone", price:800},
        {name:"tablet", price:1200},
        {name:"headphones", price:500}
    ];
    const cheapproducts = products.filter((product)=>{
        return product.price<1000;
    })
    console.log(cheapproducts);

    // similarly try the some and every method
    const ages = [18,22,16,25,30];
    const allAdults = ages.every((age)=>{
        return age>=18;
    })
    console.log(allAdults); // false
    const someAdults = ages.some((age)=>{
        return age>=18;
    })
    console.log(someAdults); // true
    






