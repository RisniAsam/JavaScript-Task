/* const arr = [45,"Asam",true,45,89,67,4,5,];
 for(a of arr)
    console.log(a); 
for(let i = 0; i < arr.length; i++){
    console.log(arr[i]);
}
 */

// =========================================

/*
 let obj = {name:"Asam",age:25,name:"safar"};
console.log(obj.name);
// console.log(obj["name"]); 
*/

//===========================================


const student = {
    id: 1,
    name: "Ahshan",
    age: 20,

    address: {
        street: "Main Street",
        city: "Kattankudy",
        district: "Batticaloa"
    },

    course: {
        name: "Full Stack Development",
        duration: "6 Months",
        trainer: {
            name: "Mr. Ali",
            experience: 5
        }
    }
};




for(obj in student){
    console.log(obj,student[obj]);
}