let role = "Student";
let attendance = 60;

switch (role) {
    case "Admin":
        console.log("Welcome, Admin");
        break;

    case "Teacher":
        console.log("Welcome, Teacher");
        break;

    case "Student":
        // Attendance 75% or above irundha exam eluthalaam
        if (attendance >= 75) {
            console.log("Exam eligible");
        } else {
            console.log("Not eligible for exam");
        }
        break;

    // Valid role illa-na
    default:
        console.log("Invalid role");
}