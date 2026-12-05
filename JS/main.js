// 1. Greeting

// var fullName = prompt("Enter your name:");
// var currAge = parseInt(prompt("Enter your age:"));
// var born = 2026 - currAge;

// console.log(`Hello ${fullName}! You are ${currAge} years old and you were born around ${born}`);


// --------------------------------------------------
// 2. Currency Converter

// var money = Number(prompt("Enter amount in EGP:"));

// var toUsd = (money / 47.22).toFixed(2);
// var toEur = (money / 54.35).toFixed(2);
// var toGbp = (money / 61.95).toFixed(2);

// console.log(`${money} EGP = $${toUsd} USD, €${toEur} EUR, £${toGbp} GBP`);


// --------------------------------------------------
// 3. Even or Odd Checker

// var val = Number(prompt("Enter a number:"));
// var type = val % 2 == 0 ? "even" : "odd";

// console.log(val + " is an " + type + " number");


// --------------------------------------------------
// 4. Time of Day Greeting

// var hr = Number(prompt("Enter hour:"));
// var msg = "";

// if (hr < 12) {
//     msg = "Good morning!";
// } else if (hr < 18) {
//     msg = "Good afternoon!";
// } else {
//     msg = "Good evening!";
// }

// console.log(hr + " → " + msg);


// --------------------------------------------------
// 5. Average Score Calculator

// var grade1 = Number(prompt("First score:"));
// var grade2 = Number(prompt("Second score:"));
// var grade3 = Number(prompt("Third score:"));

// var sum = grade1 + grade2 + grade3;
// var mean = sum / 3;
// var status = mean >= 50 ? "Pass" : "Fail";

// console.log("Average: " + mean.toFixed(2) + ", Status: " + status);


// --------------------------------------------------
// 6. Simple Calculator

// var first = Number(prompt("First number:"));
// var second = Number(prompt("Second number:"));
// var sign = prompt("Enter operator (+, -, *, /):");

// if (sign == "+") {
//     console.log(first + " + " + second + " = " + (first + second));
// } else if (sign == "-") {
//     console.log(first + " - " + second + " = " + (first - second));
// } else if (sign == "*") {
//     console.log(first + " * " + second + " = " + (first * second));
// } else if (sign == "/") {
//     console.log(first + " / " + second + " = " + (first / second));
// } else {
//     console.log("error");
// }


// --------------------------------------------------
// 7. Multiplication Table

// var tableNum = Number(prompt("Enter a number:"));
// var k = 1;

// while (k <= 10) {
//     console.log(tableNum + " x " + k + " = " + (tableNum * k));
//     k++;
// }


// --------------------------------------------------
// 8. Even Numbers Printer

// var evens = "";

// for (var k = 2; k <= 10; k += 2) {
//     evens += k;
// }

// console.log(evens);


// --------------------------------------------------
// 9. Factorial Calculator

// var product = 1;

// for (var k = 5; k >= 1; k--) {
//     product *= k;
// }

// console.log(product);


// --------------------------------------------------
// 10. Smallest Integer Finder

// var num = 0;

// do {
//     num++;
// } while (num * num <= 50);

// console.log(num);


// --------------------------------------------------
// 11. Value Swapper

// var v1 = Number(prompt("First number:"));
// var v2 = Number(prompt("Second number:"));

// v1 = v1 - v2;
// v2 = v1 + v2;
// v1 = v2 - v1;

// console.log("After Swapping: v1=" + v1 + ", v2=" + v2);


// --------------------------------------------------
// 12. Movie Access Checker

// var personAge = Number(prompt("Enter your age:"));
// var pass = prompt("Do you have a ticket? (yes/no):");

// var allowed = personAge >= 18 || pass == "yes";
// console.log("Access granted: " + allowed);


// --------------------------------------------------
// 13. Largest Number Finder

// var p = Number(prompt("First number:"));
// var q = Number(prompt("Second number:"));
// var r = Number(prompt("Third number:"));

// var biggest = p;
// if (q > biggest) {
//     biggest = q;
// }
// if (r > biggest) {
//     biggest = r;
// }

// console.log("Largest number is: " + biggest);


// --------------------------------------------------
// 14. Salary Calculator

// var workHrs = Number(prompt("Hours worked:"));
// var ratePerHr = Number(prompt("Hourly rate:"));

// var base = 0;
// var overtime = 0;

// if (workHrs <= 40) {
//     base = workHrs * ratePerHr;
// } else {
//     base = 40 * ratePerHr;
//     overtime = (workHrs - 40) * ratePerHr * 1.5;
// }

// var salary = base + overtime;
// console.log("Regular: $" + base + ", Overtime: $" + overtime + ", Total: $" + salary);


// --------------------------------------------------
// 15. BMI Calculator

// var kg = Number(prompt("Weight (kg):"));
// var meters = Number(prompt("Height (m):"));

// var index = kg / Math.pow(meters, 2);
// var label = "";

// if (index >= 30) {
//     label = "Obese";
// } else if (index >= 25) {
//     label = "Overweight";
// } else if (index >= 18.5) {
//     label = "Normal weight";
// } else {
//     label = "Underweight";
// }

// console.log("BMI: " + index.toFixed(2) + " - " + label);


// --------------------------------------------------
// 16. Shopping Cart Total

// var cost = Number(prompt("Enter price:"));
// var vat = cost * 0.1;
// var sale = cost > 100 ? cost * 0.05 : 0;
// var net = cost + vat - sale;

// console.log("Subtotal: $" + cost + ", Tax: $" + vat + ", Discount: $" + sale + ", Final: $" + net);


// --------------------------------------------------
// 17. ATM Simulator

// var opt = Number(prompt("1-Balance / 2-Withdraw / 3-Deposit:"));
// var bal = 500;

// if (opt == 1) {
//     console.log("Your balance is: $" + bal);
// } else if (opt == 2) {
//     var cash = Number(prompt("Amount to withdraw:"));
//     bal -= cash;
//     console.log("Withdrew $" + cash + ". New balance: $" + bal);
// } else if (opt == 3) {
//     var cash = Number(prompt("Amount to deposit:"));
//     bal += cash;
//     console.log("Deposited $" + cash + ". New balance: $" + bal);
// }


// --------------------------------------------------
// 18. FizzBuzz

// var text = "";
// for (var k = 1; k <= 100; k++) {
//     if (k % 15 == 0) {
//         text += "FizzBuzz ";
//     } else if (k % 3 == 0) {
//         text += "Fizz ";
//     } else if (k % 5 == 0) {
//         text += "Buzz ";
//     } else {
//         text += k + " ";
//     }
// }

// console.log(text);


// --------------------------------------------------
// 19. Star Pattern Printer

// var size = Number(prompt("Enter rows:"));
// var stars = "";

// for (var r = 1; r <= size; r++) {
//     stars += "*";
//     console.log(stars);
// }


// --------------------------------------------------
// 20. Sum of Digits

// var temp = Number(prompt("Enter a number:"));
// var ans = 0;

// while (temp > 0) {
//     ans += temp % 10;
//     temp = Math.floor(temp / 10);
// }

// console.log("Sum of digits: " + ans);
