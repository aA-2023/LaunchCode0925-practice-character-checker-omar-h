const input = require('readline-sync');

let word = input.question("Give me a word ");
let indexWord = input.questionInt("Give me an index number, and I'll tell you what character is there ");
console.log(word[indexWord]);

//indexWord serves as index number from .questionIndex user input.
