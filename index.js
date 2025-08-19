// Problem 1: Reverse a String
// Write a function that takes a string and returns it reversed.

// Example:

// Input: "hello"
// Output: "olleh"

const reverseString = (text) => {
  const reverse = text.split("").reverse().join("");
  console.log(reverse);
};
// console.log(reverseString("hello"));

// Problem 2: Count Vowels in a String
// Write a function that counts how many vowels (a, e, i, o, u) are in a given string.

// Example:

// Input: "programming"
// Output: 3

const countVowel = (text) => {
  let count = 0;
  const vowels = ["a", "e", "i", "o", "u"];
  for (let char of text.toLowerCase()) {
    if (vowels.includes(char)) {
      count++;
    }
  }

  return count;
};
// console.log(countVowel("Programming"));

// Problem 3: Check for Palindrome
// Write a function that checks if a string is a palindrome (reads the same forward and backward).

// Example:

// Input: "madam"
// Output: true
// Input: "hello"
// Output: false

const isPalindrome = (text) => {
  const reverse = text.split("").reverse().join("");
  if (text === reverse) {
    return true;
  } else {
    return false;
  }
};
// console.log(isPalindrome("madam"));

// Problem 4: Find the Maximum Number
// Write a function that takes an array of numbers and returns the largest number.

// Example:

// Input: [5, 1, 9, 3]
// Output: 9

const findMaxNumber = (numbers) => {
  let max = numbers[0];
  for (let i = 1; i < numbers.length; i++) {
    if (numbers[i] > max) {
      max = numbers[i];
    }
  }
  return max;
};

// console.log(findMaxNumber([5, 1, 9, 3]));

// Problem 5: Remove Duplicates from an Array
// Write a function that removes all duplicate numbers from an array.

// Example:

// Input: [1, 2, 2, 3, 4, 4]
// Output: [1, 2, 3, 4]

const removeDuplicatesNumber = (numbers) => {
  let newNumbers = [];
  numbers.map((number) => {
    if (!newNumbers.includes(number)) {
      newNumbers.push(number);
    }
  });
  return newNumbers;
};
// console.log(removeDuplicatesNumber([1, 2, 2, 3, 4, 4]));

// Problem 6: Sum of All Numbers in an Array
// Write a function that returns the sum of all numbers in an array.

// Example:

// Input: [1, 2, 3, 4]
// Output: 10

const sumOfNumber = (numbers) => {
  let sum = 0;
  for (let number of numbers) {
    sum += number;
  }
  return sum;
};

// console.log(sumOfNumber([1, 2, 2, 3, 4, 4]));

// Problem 7: Find Even Numbers in an Array
// Write a function that returns all even numbers from a given array.

// Example:

// Input: [1, 2, 3, 4, 5, 6]
// Output: [2, 4, 6]

const isEvenNumber = (numbers) => {
  let evenNumbers = [];
  for (let number of numbers) {
    if (number % 2 === 0) {
      evenNumbers.push(number);
    }
  }
  return evenNumbers;
};

// console.log(isEvenNumber([1, 2, 3, 4, 5, 6]));

// Problem 8: Capitalize First Letter of Each Word
// Write a function that capitalizes the first letter of each word in a string.

// Example:

// Input: "hello world"
// Output: "Hello World"

const capitalizesWord = (text) => {
  const words = text.toLowerCase().split(" ");
  const capitalizeWord = words.map((word) => {
    return word[0].toUpperCase() + word.slice(1);
  });

  return capitalizeWord.join(" ");
};

// console.log(capitalizesWord("hello world"));

// Problem 9: Find the Factorial of a Number
// Write a function that calculates the factorial of a number using a loop.

// Example:

// Input: 5
// Output: 120

const factorialNumber = (n) => {
  let result = 1;
  for (let i = 1; i <= n; i++) {
    result *= i;
  }
  return result;
};

// console.log(factorialNumber(5));

// Problem 10: PingPong Challenge
// Write a function that prints numbers from 1 to 20.

// Example:

// For multiples of 3, print "Ping"
// For multiples of 5, print "Pong"
// For multiples of both 3 and 5, print "PingPong"
// If the number is not a multiple of 3 or 5, print the number itself
// Example Output:

// 1, 2, Ping, 4, Pong, Ping, 7, 8, Ping, Pong, 11, Ping, 13, 14, PingPong, 16 …..

const pingPong = () => {
  for (let i = 1; i <= 20; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
      console.log("pingPong");
    } else if (i % 3 === 0) {
      console.log("pingPong");
    } else if (i % 5 === 0) {
      console.log("pong");
    } else {
      console.log(i);
    }
  }
};

// pingPong();
