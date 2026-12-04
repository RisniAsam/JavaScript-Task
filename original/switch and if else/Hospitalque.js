let patientType = "Regular";
let age = 65;

switch (patientType) {
    case "Emergency":
        console.log("High priority treatment");
        break;

    case "Regular":
        // 60 vayasu allathu athukku mela irundha priority assistance
        if (age >= 60) {
            console.log("Priority assistance");
        } else {
            console.log("Normal queue");
        }
        break;

    default:
        console.log("Invalid patient type");
}