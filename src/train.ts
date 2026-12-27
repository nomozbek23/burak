/* Project Stsndarts:
  - Logging standarts
  - Naming standarts
      function, method, variable => CAMEL     goHome
      class => PASCAL                         MemberService
      folder, file => KEBAB                         
      css => SNAKE                            button_style
  - Error handlings
  
 */

/*
    Traditional API
    Rest API
    GraphQL API
    ...
   */

//==========================================================

// TASK N:

// masalaning izohi:

// Shunday function yozing, u string qabul qilsin va string
// palindrom yani togri oqilganda ham, orqasidan oqilganda
// ham bir hil oqiladigan soz ekanligini aniqlab boolean
// qiymat qaytarsin.

// MASALAN: palindromCheck("dad") return true;  palindromCheck("son") return false;

// masalaning yechimi:

// function palindromCheck(str: string) {
//   const clean = str.toLowerCase();
//   const teskari = clean.split("").reverse().join("");
//   return clean === teskari;
// }

// console.log(palindromCheck("dad"));
// console.log(palindromCheck("sonon"));
// //==========================================================

// TASK M:

// masalaning izohi:

// Shunday function yozing, u raqamlardan tashkil topgan array qabul
//  qilsin va array ichidagi har bir raqam uchun raqamni ozi va hamda
//  osha raqamni kvadratidan tashkil topgan object hosil qilib, hosil
//  bolgan objectlarni array ichida qaytarsin.
// MASALAN: getSquareNumbers([1, 2, 3])
// return [{number: 1, square: 1}, {number: 2, square: 4}, {number: 3, square: 9}]

// masalaning yechimi:

// function getSquareNumbers(numbers: number[]) {
//   return numbers.map((num) => ({
//     number: num,
//     square: num * num,
//   }));
// }

// console.log(getSquareNumbers([1, 2, 3]));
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
