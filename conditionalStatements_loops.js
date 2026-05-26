// ================= TEMPERATURE CHECK =================

let temperature = 20;

if (temperature < 0) {
    console.log("It's freezing!");
}
else if (temperature >= 0 && temperature <= 15) {
    console.log("It's cold.");
}
else if (temperature >= 16 && temperature <= 25) {
    console.log("It's mild.");
}
else {
    console.log("It's warm.");
}


// ================= DIVISIBILITY CHECK =================

let checkNumber = 6;

if (checkNumber % 2 === 0 && checkNumber % 3 === 0) {
    console.log("Divisible by both.");
}
else if (checkNumber % 2 === 0) {
    console.log("Divisible by 2.");
}
else if (checkNumber % 3 === 0) {
    console.log("Divisible by 3.");
}
else {
    console.log("Not divisible by 2 or 3.");
}


// ================= FOR LOOPS =================

// Print numbers 1 to 10
for (let i = 1; i <= 10; i++) {
    console.log(i);
}


// Print even numbers between 1 and 20
for (let evenNum = 1; evenNum <= 20; evenNum++) {

    if (evenNum % 2 === 0) {
        console.log(evenNum);
    }
}


// Sum of numbers from 1 to 100
let results = 0;

for (let count = 1; count <= 100; count++) {
    results += count;
}

console.log("Sum:", results);


// Print array elements
const myNumbers = [1, 2, 3, 4, 5];

for (let index = 0; index < myNumbers.length; index++) {
    console.log(myNumbers[index]);
}


// Find largest number
const values = [3, 7, 2, 5, 10, 6];

let largest = values[0];

for (let position = 1; position < values.length; position++) {

    if (values[position] > largest) {
        largest = values[position];
    }
}

console.log("Largest:", largest);


// ================= WHILE LOOPS =================

let whileCounter = 1;

while (whileCounter <= 10) {
    console.log(whileCounter);
    whileCounter++;
}


// Print all even numbers between 1 and 20

let even = 2;

while (even <= 20) {
    console.log(even);
    even += 2;
}


// Calculate the sum from 1 to 100

let firstNumber = 1;
let totalSum = 0;

while (firstNumber <= 100) {
    totalSum += firstNumber;
    firstNumber++;
}

console.log("Sum:", totalSum);


// Print multiples of 5 less than 50

let multiple = 5;

while (multiple < 50) {
    console.log(multiple);
    multiple += 5;
}


// ================= DO WHILE =================

let doCounter = 1;

do {
    console.log(doCounter);
    doCounter++;
}
while (doCounter <= 10);


// Calculate sum from 1 to 100

let num = 1;
let total = 0;

do {
    total += num;
    num++;
}
while (num <= 100);

console.log("Total:", total);


// Prompt user until number greater than 10

let userNumber;

do {
    userNumber = prompt("Enter a number greater than 10:");
}
while (userNumber <= 10);

console.log("Valid number entered:", userNumber);


// Guessing game

let secretNumber = 7;
let guess;

do {
    guess = prompt("Guess a number between 1 and 10:");
}
while (guess != secretNumber);

console.log("Congratulations! You guessed correctly.");