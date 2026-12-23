// TASK M:

// masalaning izohi:

// Shunday function yozing, u raqamlardan tashkil topgan array qabul
//  qilsin va array ichidagi har bir raqam uchun raqamni ozi va hamda
//  osha raqamni kvadratidan tashkil topgan object hosil qilib, hosil
//  bolgan objectlarni array ichida qaytarsin.
// MASALAN: getSquareNumbers([1, 2, 3])
// return [{number: 1, square: 1}, {number: 2, square: 4}, {number: 3, square: 9}]

// masalaning yechimi:

function getSquareNumbers(numbers: number[]) {
  return numbers.map((num) => ({
    number: num,
    square: num * num,
  }));
}

console.log(getSquareNumbers([1, 2, 3]));
// [{ number: 1, square: 1 }, { number: 2, square: 4 }, { number: 3, square: 9 }]

//==========================================================

// TASK L:

// masalaning izohi:

// Shunday function yozing, u string qabul qilsin va string ichidagi
//  hamma sozlarni chappasiga yozib va sozlar ketma-ketligini buzmasdan
// stringni qaytarsin.
// MASALAN: reverseSentence("we like coding!") return "ew ekil gnidoc";

// masalaning yechimi:

// function reverseSentence(str) {
//   const words = str.split(" ");

//   const reversed = words.map((word) => word.split("").reverse().join(""));

//   return reversed.join(" ");
// }

// console.log(reverseSentence("we like coding"));
