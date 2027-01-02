//==========================================================

//TASK Q:

//masalaning izohi:

// Shunday function yozing, u 2 ta parametrga ega bo'lib
// birinchisi object, ikkinchisi string bo'lsin.
// Agar qabul qilinayotgan ikkinchi string, objectning
// biror bir propertysiga mos kelsa, 'true', aks holda mos kelmasa 'false' qaytarsin.

// MASALAN: hasProperty({ name: "BMW", model: "M3" }, "model"); return true;
// Ushbu misolda, 'model' string, objectning propertysiga mos kelganligi uchun 'true' natijani qaytarmoqda

// masalaning yechimi:

function hasProperty(obj: object, property: string): boolean {
    return Object.keys(obj).includes(property);
}

console.log(hasProperty({ name: "BMW", model: "M3" }, "model"));

console.log(hasProperty({ name: "BMW", model: "M3" }, "year"));

//==========================================================

/**
 Traditional FD   => SSR => EJS
 Modern FD        => SPA  => REACT
 */

//==========================================================

// TASK P

// masalaning izohi:

// Parametr sifatida yagona object qabul qiladigan function yozing.
// Qabul qilingan objectni nested array sifatida convert qilib qaytarsin

// MASALAN: objectToArray( {a: 10, b: 20}) return [['a', 10], ['b', 20]]

// masalaning yechimi:
// function objectToArray(obj: Record<string, number>): [string, number][] {
//   return Object.entries(obj);
// }

// console.log(objectToArray({ a: 10, b: 20 }));

//==========================================================

// TASK O:

// masalaning izohi:

// Shunday function yozing va u har xil qiymatlardan iborat array qabul qilsin.
// Va array ichidagi sonlar yig'indisini hisoblab chiqgan javobni qaytarsin

// MASALAN: calculateSumOfNumbers([10, "10", {son: 10}, true, 35]); return 45

// Yuqoridagi misolda array tarkibida faqatgina ikkita yagona son mavjud bular 10 hamda 35
// Qolganlari nested bo'lib yoki type'lari number emas.

// masalaning yechimi:

// function calculateSumOfNumbers(arr: unknown[]): number {
//   let sum = 0;

//   for (const item of arr) {
//     if (typeof item === "number") {
//       sum += item;
//     }
//   }

//   return sum;
// }
// console.log(calculateSumOfNumbers([10, "10", { son: 10 }, true, 35]));
//==========================================================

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
