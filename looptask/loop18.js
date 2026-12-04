// Task 18: Bus Reservation System----------------------------------------------------

let seats = new Array(40).fill(false);
console.log(seats);
let bookedCount = 0;

while (bookedCount < 40) {

    let input = prompt( "Enter seat number (1-40)\nOr type EXIT to stop:");

    if (input === null || input.toUpperCase() === "EXIT") {
        console.log("Booking stopped by user.");
        break;
    }

    let seatNumber = Number(input);
    let index = seatNumber - 1;

    // validation
    if (seatNumber < 1 || seatNumber > 40 || isNaN(seatNumber)) {
        console.log("Invalid seat number ❌");
        continue;
    }

    // already booked check
    if (seats[index]) {
        console.log(`Seat ${seatNumber} already booked 🔴`);
    } else {
        seats[index] = true;
        bookedCount++;
        console.log(`Seat ${seatNumber} booked successfully ✅`);
    }

    console.log(`Remaining seats: ${40 - bookedCount}`);
}

// final output
if (bookedCount === 40) {
    console.log("Bus fully booked 🚌");
}
