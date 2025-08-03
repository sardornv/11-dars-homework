// 1. Har bir soâ€˜zni katta harf bilan yozish



// function capitalizeWords(str) {

// }

  

// 2. Massivdagi har bir ismni katta harfga oâ€˜tkazing




// function toUpperNames(names){
//       return names.map(function (arr){
//         return arr.toUpperCase();
//     })
// }

// console.log(toUpperNames(["ali", "vali", "hasan"]));



// 3. Massivda nechta musbat son borligini toping



// function countPositive(numbers) {
//     return numbers.filter(num => num > 0).length;
// }

// console.log(countPositive([1, -3, 4, 0, 6]));



// 4. Stringdagi boâ€˜sh joylarni olib tashlang



// function removeSpaces(str) {
//     return str.trim().replaceAll(" ","")
// }

// console.log(removeSpaces("  salom   dunyo  "));



// 5. Berilgan sonlar orasidan biror juft son bor-yoâ€˜qligini tekshiring



// const num = [1,3,5,8]

// function hasEvenNumber(arr) {
//     return arr.some(function (even) {
//         return even % 2 == 0;
//     })
// }

// console.log(hasEvenNumber(num));



// 6. Massivdagi 0 qiymatli elementlarni olib tashlang



// const numbers = [1,2,0,4,5,0,4]

// function removeZeros(arr) {
//     return arr.filter(function (zero) {
//         return zero !== 0;
//     })
// }

// console.log(removeZeros(numbers));



// 7. Har bir soâ€˜zni teskari qilib qaytaring



// function reverseWords(str) {
//     return str
//     .split(' ')
//     .map(word => word.split("").reverse().join(""))
// }

// console.log(reverseWords("salom dunyo"));                      



// 8. Faqat 3 harfli soâ€˜zlarni qoldiring



// function threeLetterWords(words) {
//     return words.filter(function (str) {
//         return str.length == 3;
//     })
// }

// console.log(threeLetterWords(["sal", "olma", "yashil", "bor"]));



// 9. Massivdagi sonlarni 2 ga koâ€˜paytiring



// function doubleNumbers(numbers) {
//     return numbers.map(function (num){
//         return num * 2
//     })
// }

// console.log(doubleNumbers([1,2,3]));



// 10. Matndagi har bir harfni alohida massivga oling



// function splitChars(str) {
//     return str.split('')
// }

// console.log(splitChars("hello"));



// 11. Massivdagi butun sonlarni saqlang



// function onlyIntegers(arr) {
//         return arr.filter(function (num) {
//             return Number.isInteger(num);
//         })
// }

// console.log(onlyIntegers([1.5, 2, 3.1, 4]));



// 12. Massivdagi har bir elementga uning indexini qoâ€˜shing



// function addIndex(arr) {
//     return arr.map(function (num, index) {
//         return num + index 
//     })
// }

// console.log(addIndex([10, 20, 30]));



// 13. Stringda nechta 'a' harfi borligini sanang



// function countA(str) {
//     return str 
//     .toLowerCase()
//     .split('')
//     .filter(letter => letter ==='a').length
// }

// console.log(countA("Ananas"));



// 14. Har bir soâ€˜zdan faqat birinchi harfni oling



// function getInitials(str) {
//     return str
//     .split(" ")
//     .map(word => word[0])
//     .join("")
// }

// console.log(getInitials("Hello World From JS"));



// 15. Ichma-ich massivlarni tekislashtiring



// function flattenArray(arr) {
//     return arr.flat()
// }

// console.log(flattenArray([1, [2, 3], [4, 5]]));



// 16. Faqat harflardan iborat stringlarni ajrating



// function onlyWords(arr) {
//     return arr.filter(function (word) {
//         return /^[a-zA-Z]+$/.test(word)
//     })
// }

// console.log(onlyWords(["hello", "123", "world!", "JS"])); 



// 17. Stringdagi raqamlarni sonlarga aylantiring



// function extractNumbers(str) {
//     return str
//     .split('')
//     .filter(num => num > 0)
//     .map(number => Number(number))
// }

// console.log(extractNumbers("ab1c3d2"));



// 18. Har bir soâ€˜zni teskari qilib, oxirgi soâ€˜zni katta harf bilan qaytaring



// function specialReverse(str) {
//     return str
//     .split(" ")
//     .map(word => word.split('').reverse().join(''))
// }

// console.log(specialReverse("salom dunyo js")); 



// 19. 2-qavatgacha boâ€˜lgan ichki massivlarni flatten qiling (flatMap bilan)



// function flatMapExample(arr) {
//     return arr.flatMap(function (array) {
//         return array
//     })
// }

// console.log(flatMapExample([1, [2, [3, 4]], 5]));



// 20. Massivda barcha qiymatlar son ekanligini tekshiring



// function allNumbers(arr) {
//     return arr.every(num => typeof num === 'number')
// }

// console.log(allNumbers([1, 2, 3]));