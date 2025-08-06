import checkPrime from "./prime.js";   

const number = 29; // Example number to check
if (checkPrime(number)) {
    console.log(`${number} is a prime number.`);
}   else {
    console.log(`${number} is not a prime number.`);
}