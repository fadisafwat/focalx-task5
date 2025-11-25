
// 1. Reverse a String
// Problem: Write a function that takes a string as an argument and returns the string reversed.

// Example:
// Input: "javascript"
// Output: "tpircsavaj"
function reverseWord(original){
    let reversed = "";
    for(let i = original.length -1; i >= 0; i--){
        reversed = reversed + original[i];
        console.log(reversed);
    }   
}
// Testing: 
console.log("-----------------------------------")
console.log("Testing Problem #1 Reverse a String")
console.log("-----------------------------------")
let w1 = "javascript"
reverseWord(w1)

// 2. Palindrome Check
// Problem: Write a function that checks if a given string is a palindrome (reads the same forwards and backward). It should return true if it is a palindrome and false if it is not.

// Example:
// Input: "madam"
// Output: true
// Input: "hello"
// Output: false
 
function checkPalindrome(s){
    console.log("Input string is: " + s)
    let left = 0
    let right = s.length-1
    for(let i = 0; i <= (s.length)/2;i++){
        if(s[left] !== s[right]){
            console.log("String is not palindrum")
            break;
        }else {
            left++
            right--
            console.log("String is palindrom")
        }
    }
    
}
// Testing:
console.log("-----------------------------------------------------------")
console.log("Testing Problem #2 Checks if a given string is a palindrome")
console.log("-----------------------------------------------------------")
let s1 = "madam"
checkPalindrome(s1)
let s2 = "hello"
checkPalindrome(s2)


// 3. Find the Maximum Number in an Array
// Problem: Write a function that takes an array of numbers and returns the largest number in it.

// Example:
// Input: [1, 5, 3, 9, 2]
// Output: 9
function checkMaxNumber(arr){
    console.log("The input array: " + arr)
    let max = arr[0]
    for(let i = 1; i <= arr.length; i++){
        let c = arr[i]
        if(c > max){
            max = c
        }
    }
    console.log("The max number is: " + max)
}
// Testing:
console.log("---------------------------------------------------------")
console.log("Testing Problem #3 Returns the largest number in an array")
console.log("---------------------------------------------------------")
const arr = [1, 5, 3, 9, 2]
let max = checkMaxNumber(arr)


// 4. Factorial Calculation
// Problem: Write a function that calculates the factorial of a given number. (The factorial of 5 is 5 * 4 * 3 * 2 * 1).

// Example:
// Input: 5
// Output: 120

function calcFactorial(num){
    let result = 1
    for(let i = 1; i <= num; i++){
        result = result * i
    }
    console.log("The factorial number for " + num + " is: " + result)
}
// Testing:
console.log("-------------------------------------------------------------")
console.log("Testing Problem #4 calculates the factorial of a given number")
console.log("-------------------------------------------------------------")
let num = 5
calcFactorial(num)


// 5. Prime Number Check
// Problem: Write a function that takes an integer num and checks if it is a prime number. A prime number is a natural number greater than 1 that has no positive divisors other than 1 and itself. The function should return true if the number is prime and false otherwise.

// Example:
// Input: 7
// Output: true
// Input: 10
// Output: false (because it's divisible by 2 and 5)

function checkPrimeNum(num){
    let isPrime = true
    if(num <= 1){
        isPrime = false
        console.log("The number is not prime")
    }else {
        for(let i = 2; i <= num; i++){
            if(num % i === 0){
                isPrime = false
                console.log("The number is not prime")
                break;
            }else {
                isPrime = true
                console.log("The number is prime")
            }
        }
    }
}

// Testing: there is a problem
console.log("-------------------------------------------------------------")
console.log("Testing Problem #5 checks if a number is a prime one")
console.log("-------------------------------------------------------------")
let number = 3
checkPrimeNum(number)


// 6. Remove Duplicates from an Array
// Problem: Write a function that takes an array and returns a new array containing only the unique elements (no duplicates).

// Example:
// Input: [1, 2, 2, 3, 4, 4, 5]
// Output: [1, 2, 3, 4, 5]

function removeDuplicate(arr){
    console.log("The input array: " + arr)
    let orderedArr = []
    orderedArr[orderedArr.length] = arr[0]
    let current = arr[0]
    for(let i = 1; i < arr.length; i++){
        if(current == arr[i]){
            console.log("we found a dublication")
        }else {
            orderedArr[orderedArr.length] = arr[i]
            current = arr[i]
        }
    }
    console.log("The ordered array: " + orderedArr)
}
// Testing:
console.log("--------------------------------------------------")
console.log("Testing Problem #6 Remove Duplicates from an Array")
console.log("--------------------------------------------------")
let arr6 = [1, 2, 2, 3, 3, 3, 4,5,5,6,7,8,8]
removeDuplicate(arr6)


// 7. Find the Missing Number in a Sequence
// Problem: You are given an array containing 99 unique numbers whose values range from 1 to 100. Write a function to find the missing number.

// Example:
// Input: An array containing all numbers from 1 to 100 except for the number 55.
// Output: 55

function findMissingNum(arr){
    // Calculate the full sum of the numbers including the missing using this formula:
    // n * n + 1 / 2
    let fullLength = arr.length + 1
    let fullSum = (fullLength * (fullLength + 1)) / 2
    console.log("the Full Sum = " + fullSum)
    //Calculate the actual sum of the array of numbers given
    let actualSum = 0
    for(let i = 0; i < arr.length; i++){
        actualSum += arr[i]
    }
    console.log("The actual sum = " + actualSum)
    console.log("The missing number is " + (fullSum - actualSum))
}
// Testing:
console.log("--------------------------------------------------------")
console.log("Testing Problem #7 Find the Missing Number in a Sequence")
console.log("--------------------------------------------------------")
let arr7 = [1,2,3,4,6,7,8,9,10,11,12]
findMissingNum(arr7)


// 8. Capitalize the First Letter of Each Word
// Problem: Write a function that takes a sentence and returns a new sentence with the first letter of each word capitalized.

// Example:
// Input: "hello world from javascript "
// Output: "Hello World From Javascript"

//i = 16
//i[] = 
function capitalizeFirstLetter(sentence){
    //We need to split the sentence into an array of strings
    let finalArray = []
    let tempString = ""
    let finalString = ""
    for(let i = 0; i < sentence.length; i++){
        if(sentence[i] !== " "){
            tempString += sentence[i]
        }else{
            for(let i = 0; i < tempString.length; i++){
                if(i == 0){
                    finalString += tempString[0].toUpperCase()
                    console.log(finalString)
                }else{
                    finalString += tempString[i]
                }
            }
            finalArray[finalArray.length] = finalString
            console.log(finalArray)
            tempString = ""
            finalString = ""
        }
    }
}
// Testing: there is a problem
console.log("-----------------------------------------------------------")
console.log("Testing Problem #8 Capitalize the First Letter of Each Word")
console.log("-----------------------------------------------------------")
let sentence = "hello world from javascript "
capitalizeFirstLetter(sentence)


// 9. Anagram Check
// Problem: Write a function to check if two strings are anagrams of each other (contain the same characters with the same frequency).

// Example:
// Input: "listen", "silent"
// Output: true
// Input: "hello", "world"
// Output: false
//i = i
//count = 1
function checkAnagrams(s1, s2){
    let count = 0
    for(let i = 0; i < s1.length; i++){
        for(let j = 0; j < s2.length; j++){
            if(s1[i] === s2[j]){
                count += 1
                break;
            }
        }
    }
    if(count == s1.length){
        console.log("true")
    }else{
        console.log("false")
    }
}
// Testing:
console.log("-----------------------------------------------------------")
console.log("Testing Problem #9 Anagram Check")
console.log("-----------------------------------------------------------")
let str1 = "listen"
let str2 = "silent"
console.log("the two words, " + str1 + " and " + str2 + " are: " )
checkAnagrams(str1,str2)


// 10. Chunk an Array
// Problem: Write a function that takes an array and a size number, and splits the array into subarrays of the specified size.

// Example:
// Input: [1, 2, 3, 4, 5, 6, 7], 3
// Output: [[1, 2, 3], [4, 5, 6], [7]]

function splitArray(arr, size){
    let result = []
    for(let i = 0; i < arr.length; i++){
        if(i !== size){
            result[result.length] = arr[i]
        }else{
            i+=size
        }
    
    }
    console.log(result)
}
// Testing: I could not make the remaining chunks
console.log("-----------------------------------------------------------")
console.log("Testing Problem #10 Chunk an Array")
console.log("-----------------------------------------------------------")
let arr10 = [1, 2, 3, 4, 5, 6, 7]
let size = 3
splitArray(arr10, size)


// 11. Find a Pair of Numbers that Sum to a Target Value
// Problem: Write a function that takes an array of numbers and a target number, and returns the first pair of numbers from the array that sum up to the target.

// Example:
// Input: [10, 5, 2, 7, 8, 3], 10
// Output: [2, 8]


function sumTwoNums(nums, target_num){
    console.log("Input string is: " + nums)
    let result = [];
    let num1 = 0
    let num2 = 0
    for(let i = 0; i < nums.length; i++){
        for(let j = nums.length-1; j >= 0; j--  )
            if(nums[i] + nums[j] == target_num){
            num1 = nums[i]
            num2 = nums[j]
            break;
        }
    }
    result[0] = num1
    result[1] = num2
    console.log("The correct pairs are: " + result)
}
// Testing:
console.log("---------------------------------------------------------------------")
console.log("Testing Problem #11 Find a Pair of Numbers that Sum to a Target Value")
console.log("---------------------------------------------------------------------")
let nums = [10, 5, 2, 7, 8, 3]
let targetNum = 10
sumTwoNums(nums, targetNum)


// 12. Rotate an Array to the Left
// Problem: Write a function that takes an array and a number n, and rotates the array elements to the left by n positions.

// Example:
// Input: [1, 2, 3, 4, 5], 2
// Output: [3, 4, 5, 1, 2]
function rotateArray(arr, k) {
    console.log("the input array: " + "[" + arr + "]" + "," + k) 
    let temp1 = arr[0];
    let temp2 = arr[1];
    for (let i = 0; i < arr.length - 1; i++) {
        arr[i] = arr[i + k];
    }
    arr[arr.length - 1] = temp2;
    arr[arr.length - 2] = temp1;
    console.log("the rotated Array: " + arr)
}
// Testing:
console.log("-------------------------------------------------------------------------")
console.log("Testing Problem #12 rotates the array elements to the left by n positions")
console.log("-------------------------------------------------------------------------")
let arr12 = [1, 2, 3, 4, 5]
let n = 2
rotateArray(arr12, n)


// 13. Find the Intersection of Two Arrays
// Problem: Write a function that takes two arrays and returns a new array containing only the elements that are common to both arrays (the intersection).

// Example:
// Input: [1, 2, 3, 4], [3, 4, 5, 6]
// Output: [3, 4]
function findIntersection(arr1, arr2){
    console.log("Array 1: " + arr1)
    console.log("Array 2: " + arr2)
    let result = []
    for(let i = 0; i < arr1.length; i++){
        for(let j = 0; j < arr2.length; j++){
            if(arr1[i] === arr2[j]){
                result[result.length] = arr1[i]
            }
        }
    }
    console.log("the common elements: " + result)
}
// Testing:
console.log("-------------------------------------------------------------------------")
console.log("Testing Problem #13 Find the Intersection of Two Arrays")
console.log("-------------------------------------------------------------------------")
let arr1 = [1, 2, 3, 4]
let arr2 = [3, 4, 5, 6]
findIntersection(arr1, arr2)


// 14. Count Character Frequency in a String
// Problem: Write a function that takes a string and returns an object representing a frequency map, where each key is a character and its value is the number of times it appears.

// Example:
// Input: "hello"
// Output: { h: 1, e: 1, l: 2, o: 1 }
// function countFrequency(string){
//     let count = {}
//     for (const item of string) {
//             if (count[item]) {
//                 count[item]++;
//             } else {
//                 count[item] = 1;
//             }
//         }
//     return count
// }
// Testing:
// console.log("-------------------------------------------------------------------------")
// console.log("Testing Problem #14 Count Character Frequency in a String")
// console.log("-------------------------------------------------------------------------")
// let str = "hello"
// const count = countFrequency(str)




// 15. Flatten a Nested Array
// Problem: Write a function that flattens a nested array (an array containing elements that may themselves be arrays) into a single, flat array.

// Example:
// Input: [1, [2, 3], [4, [5, 6]]]
// Output: [1, 2, 3, 4, 5, 6]




// 16. Find the Longest Word in a Sentence
// Problem: Write a function that takes a sentence and returns the longest word in it. If there are multiple words with the same maximum length, return the first one that appears.

// Example:
// Input: "The quick brown fox jumped over the lazy dog"
// Output: "jumped"

function findLongestWord(string){
    console.log("The input String is:" + string)
    let currentCount = 0 
    let maxCount = 0
    let currentString = ""
    let maxString = ""
    for(let i = 0; i < string.length; i++){
        if(string[i] != " "){
            currentCount++
            currentString += string[i]
        }else if(currentCount > maxCount){
            maxCount = currentCount
            maxString = currentString
            currentCount = 0
            currentString = ""
        }
    }
    console.log("The longest word is: " + maxString)
}
// Testing: -- there is a problem with the result
console.log("-------------------------------------------------------------------------")
console.log("Testing Problem #16 Find the Longest Word in a Sentence")
console.log("-------------------------------------------------------------------------")
let str = "The quick brown fox jumped over the lazy dog "
findLongestWord(str)


// 17. Find the Most Frequent Element in an Array
// Problem: Write a function that takes an array of numbers or strings and returns the most frequently occurring element.

// Example:
// Input: [1, 2, 3, 2, 2, 4, 5, 2]
// Output: 2
// Input: ['a', 'b', 'c', 'a', 'b', 'a']
// Output: 'a'

function findMostFrequent(arr){
    console.log("The input array is: " + arr)
    let temp = 0
    let counts = 0
    let mostFreq
    for(let i = 0; i < arr.length; i++){
        var curr = arr[i];
        if(counts === 0){
         counts = 1;    
      }else{
         counts++;
      }
      if(counts > temp){
         temp = counts;
         mostFreq = arr[i];
      }
    }
    console.log("The most frequent element: " + mostFreq)
}
// Testing: 
console.log("-------------------------------------------------------------------------")
console.log("Testing Problem #17 Find the Most Frequent Element in an Array")
console.log("-------------------------------------------------------------------------")
let arr17 = [1, 2, 3, 2, 2, 4, 5, 2]
findMostFrequent(arr17)
let arr17c = ['a', 'b', 'c', 'a', 'b', 'a']
findMostFrequent(arr17c)


// 18. Sort an Array of Objects by a Property
// Problem: You have an array of objects, where each object represents a person with a name and age. Write a function to sort the array by age in ascending order (from youngest to oldest) without using Array.prototype.sort.

// Example:
// Input: [{ name: "Alice", age: 30 }, { name: "Bob", age: 25 }, { name: "Charlie", age: 35 }]
// Output: [{ name: "Bob", age: 25 }, { name: "Alice", age: 30 }, { name: "Charlie", age: 35 }]
// Solution: (Using Bubble Sort algorithm)




















// 19. Find the First Non-Repeating Character
// Problem: Write a function that takes a string and finds the first character that does not repeat.

// Example:
// Input: "swiss"
// Output: "w"
// Input: "aabbcc"
// Output: null (or a suitable message)



















// 20. Symmetric Difference of Two Arrays
// Problem: Write a function that takes two arrays and returns a new array containing the elements that are present in one of the arrays, but not in both.

// Example:
// Input: [1, 2, 3], [3, 4, 5]
// Output: [1, 2, 4, 5]
function findDifference(arr1, arr2){
    console.log("Array 1: " + arr1)
    console.log("Array 2: " + arr2)
    let result = []
    let flag = false
    //Array 1
    for(let i = 0; i < arr1.length; i++){
        for(let j = 0; j < arr2.length; j++){
            if(arr1[i] == arr2[j]){
                flag = true
                break;
            }else{
                flag = false
            }
        }
        if(!flag){
            result[result.length] = arr1[i]
        }
    }
    //Array 2
    for(let i = 0; i < arr2.length; i++){
        for(let j = 0; j < arr1.length; j++){
            if(arr2[i] == arr1[j]){
                flag = true
                break;
            }else{
                flag = false
            }
        }
        if(!flag){
            result[result.length] = arr2[i]
        }
    }
    console.log("The Difference Elements: " + result)
}
// Testing:
console.log("-------------------------------------------------------------------------")
console.log("Testing Problem #20 Symmetric Difference of Two Arrays")
console.log("-------------------------------------------------------------------------")
let array1 = [1, 2, 3]
let array2 = [3, 4, 5]
findDifference(array1, array2)