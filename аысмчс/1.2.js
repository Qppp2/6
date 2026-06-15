//1

let number = 12345;

let firstDigit = String(number)[0];

console.log(firstDigit);


//2

let number2 = 12345;

let lastDigit = number % 10;

console.log(lastDigit);


//3

let number3 = 12345;

let str = String(number);

let firstDigit2 = Number(str[0]);
let lastDigit2 = number % 10;

let sum = firstDigit + lastDigit;

console.log(sum);


//4

let number4 = 12345;

let count = String(Math.abs(number4)).length;

console.log(count);


//5

let num1 = 123;
let num2 = 156;

let firstDigit3 = String(Math.abs(num1))[0];
let firstDigit4 = String(Math.abs(num2))[0];

if (firstDigit3 === firstDigit4) {
  console.log("Первые цифры совпадают");
} else {
  console.log("Первые цифры не совпадают");
}