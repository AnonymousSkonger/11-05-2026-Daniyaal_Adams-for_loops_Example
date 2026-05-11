//Setting paramaters
let employees = [];
let noOfWorkingDays = [];
let payRates = [];
let salaries = [];
//adding employees, salary and number of working days to the arrays
function addDetails() {
    //loop to get employee names from the user
    for (let i = 0; i < 5; i++) {
        //prompt for names
        let name = prompt("Enter employee name:");
        let payRate = prompt("Enter employee pay rate:");
        let days = prompt("Enter number of working days:");
        let salary = payRate * days;
        //add names to the employees array
        employees.push(name);
        payRates.push(payRate);
        noOfWorkingDays.push(days);
        salaries.push(salary);
    }
    //display the employee details on the page
    let employeeDetails = "";
    for (let i = 0; i < employees.length; i++) {
        employeeDetails += `<p>${employees[i]} - Pay Rate: ${payRates[i]}, Working Days: ${noOfWorkingDays[i]}, Salary: ${salaries[i]}</p>`;
    }
    document.getElementById("employeeList").innerHTML = employeeDetails;
}