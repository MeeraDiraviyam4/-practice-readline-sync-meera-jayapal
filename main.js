const readlineSync = require('readline-sync');

// 1. Prompt user for their name and greet
const userName = readlineSync.question("What is your name? ");
console.log(`Hello, ${userName}! Welcome to the Values, Data Types, and Operations quiz.`);

// 2. Ask 5 questions and store responses in variables
const answer1 = readlineSync.question("1. What data type is used to store text? ");
const answer2 = readlineSync.question("2. What symbol is used for assignment in JavaScript? ");
const answer3 = readlineSync.question("3. How many bits are used to represent a Boolean value? (Enter a number) ");
const answer4 = readlineSync.question("4. What operator checks for strict equality? ");
const answer5 = readlineSync.question("5. Which JavaScript keyword declares a variable with block scope? ");

// 3. Print the values of the answers back to the user
console.log("\nThank you for your answers! Here's what you provided:");
console.log(`1. Data type for text: ${answer1}`);
console.log(`2. Assignment symbol: ${answer2}`);
console.log(`3. Number of bits for Boolean: ${answer3}`);
console.log(`4. Strict equality operator: ${answer4}`);
console.log(`5. Keyword for block-scoped variable: ${answer5}`);