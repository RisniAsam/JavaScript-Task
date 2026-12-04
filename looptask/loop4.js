// Task 4: Multiplex Seat Booking----------------------------------------------------------------------------------

// method1-----<<<<<<<<<

/*
let seats = new Array(50).fill(false);// all seats available

seats[0] = true;// Example: booking some seats (Seat 1 booked)
seats[8] = true;// Example: booking some seats (Seat 9 booked)
seats[35] = true;// Example: booking some seats (Seat 36 booked)
seats[48] = true;// Example: booking some seats (Seat 49 booked)

// Display seats using FOR loop
for (let i = 0; i < 50; i++){
    if (seats[i] === true){
        console.log(`Seat ${i + 1}: Booked  🔴`);//console.log("Seat " + (i + 1) + ": Booked");
    }else{
        console.log(`Seat ${i + 1}: Available 🟢`);
    }
} 
*/

// method 2-----<<<<<<<<<


let seats = new Array(50).fill(false);

let seatNumber = Number(prompt("Enter seat number (1-50): "));

let index = seatNumber - 1;// convert seat number to index


// validation
if (seatNumber < 1 || seatNumber > 50) {
    console.log("Invalid seat number");
}
else if (seats[index] === true) {
    console.log("Seat already booked 🔴");
}
else {
    seats[index] = true;
    console.log(`Seat ${seatNumber} booked successfully 🟢`);
}

// display all seats
for (let i = 0; i < 50; i++) {
    if (seats[i]) {
        console.log(`Seat ${i + 1}: Booked 🔴`);
    } else {
        console.log(`Seat ${i + 1}: Available 🟢`);
    }
}
