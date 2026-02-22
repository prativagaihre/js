// object is a collection of key value pairs
// collection of multiple datatypes, sepereted by commas,
// object can have key and methods,


const students = {
    name: "prativa",
    rollno: 1,
    address: "butwal",
    isgraduated: false,
    changename:function(name){
        this.name = name;
    },
    marks:{
        physics:10,
        chemistry:10,
        maths:20
    },
    workdays:[1,2,3,4,5]
}

students.changename("put your name");
console.log("physics marks"+students.marks.physics);

const employee ={
    id:1,
    username:'xyz',
    designation: "software engineer",
    salary:'166LPA',
    ismarried:true,
}
for(const key in employee){
    console.log(key+" "+employee[key]);
}



