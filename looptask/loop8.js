// Task 8: Online Order Tracking---------------------------------------------------------------------

// method 1 <==================

/* 

let status = [
    "Order Accepted",
    "Packed",
    "Shipped",
    "Out for Delivery",
    "Delivered"
]

let  i = 0;

while(status[i] !== "Delivered"){
    console.log(status[i]);
    i++;
}
console.log(status[i]);
console.log("Order Compeleted"); 

*/

// method 2 <==================
/* 
let status = "Order Accepted";

while(status !== "Delivered"){
    
    alert(`Current Status: ${status}`);
    status = prompt("Enter next status:\nPacked\nShipped\nOut for Delivery\nDelivered");

    if(status === null){
        alert("Tracking Cancelled");
        break;
    }else if(status.trim() === ""){//.trim() removes spaces from both sides
        alert("Please enter a valid status");
        continue;
        
    }
}
if (status === "Delivered"){
    alert("Order Delivered");
} 
*/
let status = "Order Accepted";

while (status !== "Delivered") {

    alert(`Current Status: ${status}`);

    let nextStatus = prompt("Enter next status:\nPacked\nShipped\nOut for Delivery\nDelivered");

    if (nextStatus === null) {
        alert("Tracking Cancelled");
        break;
    }else if (nextStatus.trim() === "") { //.trim() removes spaces from both sides
        alert("Please enter a valid status");
        continue; // go back to start of loop

    }else if (nextStatus !== "Order Accepted" && nextStatus !== "Packed" && nextStatus !== "Shipped" && nextStatus !== "Out for Delivery" && nextStatus !== "Delivered" ){
        alert("Invalid status! Please choose from the given options.");
        continue;
    }

    status = nextStatus;
}

if (status === "Delivered") {
    alert("Order Delivered");
}


// method 3 <==================
/* 
let statuses = [
    "Order Accepted",
    "Packed",
    "Shipped",
    "Out for Delivery",
    "Delivered"
];

let index = 0;

while (statuses[index] !== "Delivered") {
    alert(`Current Status: ${statuses[index]}`);

    let choice = prompt("Type NEXT to move to the next status");

    if(status === null){
        alert("Tracking Cancelled");
        break;
    }else if(choice.toUpperCase() === "NEXT") {
        index++;
    }
}

alert(`Current Status: ${statuses[index]}`);
alert("Order Delivered!");

 */












/* 
    "Order Accepted",
    "Packed",
    "Shipped",
    "Out for Delivery",
    "Delivered" 
*/