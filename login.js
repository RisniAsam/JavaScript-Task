//method 1: using if-else statements
/* 
let email = "admin";
let password = "admin123";

if (email === "admin" && password === "admin123") {
  console.log("Login successful!");

} else if (email === "admin" && password !== "admin123") {
  console.log("Incorrect password!");

} else if (email !== "admin" && password === "admin123") {
  console.log("Incorrect email!");

} else {
  console.log("Login failed!");
} */

// method 2:

let email = "admin";
let password = "admin123";

if (email == "admin"){
    if(password == "admin123"){
        console.log("Login successful!");
    }else{
        console.log("Wrong password!");
    }
}else{
    console.log("Wrong email!");
}

