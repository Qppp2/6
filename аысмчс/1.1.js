//1

let number = -5;

if (number < 0) {
  console.log("Число отрицательное");
} else if (number > 0) {
  console.log("Число положительное");
} else {
  console.log("Число равно нулю");
}


//2

let str = "Привет";

console.log(str.length);


//3

let str2 = "Привет";

console.log(str[str.length - 1]);


//4

let number2 = 8;

if (number2 % 2 === 0) {
  console.log("Число чётное");
} else {
  console.log("Число нечётное");
}


//5

let word1 = "кот";
let word2 = "кошка";

if (word1[0] === word2[0]) {
  console.log("Первые буквы совпадают");
} else {
  console.log("Первые буквы не совпадают");
}


//6

let word = "сечь";

let result;

if (word[word.length - 1] === "ь") {
  result = word[word.length - 2];
} else {
  result = word[word.length - 1];
}

console.log(result);