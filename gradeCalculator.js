//Taking a value in using prompt()
let value = prompt("Enter a value between 0 - 100:");

//Validating whether the value is a number or not
while (isNaN(value)) {
    value = prompt("Enter a valid number between 0 - 100:");
}
value = Number (value);

//Checking the number is in between 0-100
while (value<0 || value>100) {
    alert ("Invalid score. Enter a value score again!");
    value = prompt("Enter a valid number between 0 - 100:");
    value = Number(value);
} 

//Conditions to evaluate grades 
if (value >=90 && value<= 100) {
    alert ("Grade - A");
} else if (value >=80) {
    alert ("Grade - B");
} else if (value >=70) {
    alert ("Grade - C");
} else if (value >=60) {
    alert ("Grade - D");
} else {
     alert ("Grade - F");
} 
