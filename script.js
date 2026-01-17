//  ======================================================
// !============ JAVASCRIPT ARRAY METHODS =================
// ========== (Programiz.com ketma-ketligi) ==============
// ======================================================

//  !1️⃣ Array length
// * Vazifasi: array ichidagi elementlar sonini qaytaradi
// * Syntax: array.length
// Misol:
// let arr1 = [1, 2, 3]
// console.log(arr1.length) // 3
// * Vazifa: 5 ta elementli array uzunligini chiqar
// let arr = [1, 2, 3, 4, 5];
// console.log(arr.length);

// ! 2️⃣ Array toString()
//  * Vazifasi: arrayni stringga aylantiradi
//  * Syntax: array.toString()
// Misol:
// let arr2 = ["a", "b", "c"]
// console.log(arr2.toString()) // a,b,c
// Vazifa: sonli arrayni stringga aylantir
// let arr2 = ["1", "2", "3"]
// console.log(arr2.toString());

//! 3️⃣ Array join()
// *  Vazifasi: elementlarni belgi bilan birlashtiradi
// *  Syntax: array.join(separator)
// Misol:
// let arr3 = ["JS", "HTML", "CSS"]
// console.log(arr3.join(" - ")) // JS - HTML - CSS
// ? Vazifa: elementlarni "|" bilan birlashtir
//  let arr3 = ["JS", "HTML", "CSS"]
//  console.log(arr3.join("|"));

// !4️⃣ Array pop()
// *  Syntax: array.pop()
// *  Vazifasi: oxirgi elementni o‘chiradi
// Misol:
// let arr4 = [1, 2, 3]
// arr4.pop()
// console.log(arr4) // [1,2]
// Vazifa: oxirgi elementni olib tashla
//  let arr3 = ["JS", "HTML", "CSS"]
// console.log(arr3.pop());

// !5️⃣ Array push()
// * Syntax: array.push(value)
//  * Vazifasi: oxiriga element qo‘shadi
// Misol:
// let arr5 = [1, 2]
// arr5.push(3)
// console.log(arr5) // [1,2,3]
// Vazifa: oxiriga 10 qo‘sh
//  let arr5 = [1, 2]
//  arr5.push(10)
//  console.log(arr5);

//! 6️⃣ Array shift()
// * Syntax: array.shift()
//  * Vazifasi: birinchi elementni olib tashlaydi
// // Misol:
// let arr6 = ["a", "b", "c"]
// arr6.shift()
// console.log(arr6) // ["b","c"]
// Vazifa: birinchi elementni o‘chir
// let arr = ["a", "b", "c"]
// arr.shift()
// console.log(arr);

// !7️⃣ Array unshift()
// *Syntax: array.unshift(value)
// *  Vazifasi: boshiga element qo‘shadi
// Misol:
// let arr7 = [2, 3]
// arr7.unshift(1)
// console.log(arr7) // [1,2,3]
// Vazifa: boshiga 0 qo‘sh
// let arr = [2, 3];
// arr.unshift(0);
// console.log(arr);

// !8️⃣ Array concat()
// * Vazifasi: arraylarni birlashtiradi
// Misol:
// *  Syntax: array1.concat(array2)
// let a1 = [1, 2]
// let a2 = [3, 4]
// console.log(a1.concat(a2)) // [1,2,3,4]
// Vazifa: 3 ta arrayni birlashtir
// let a1 = [1, 2];
// let a2 = [3, 4];
// let a3 = [4, 5];
// console.log(a1.concat(a2, a3));

// !9️⃣ Array splice()
// * Vazifasi: element qo‘shish yoki o‘chirish
// Misol:
//  * Syntax: array.splice(index, deleteCount, item)
// let arr9 = [1, 2, 3, 4]
// arr9.splice(1, 1, 10)
// console.log(arr9) // [1,10,3,4]
// ? Vazifa: 2-indexga yangi qiymat qo‘sh
// let arr = [1, 2, 3, 4];
// let added = arr.splice(2, 0, 12);
// console.log(arr);

// !🔟 Array slice()
// * Syntax: array.slice(start, end)
// *  Vazifasi: arraydan nusxa oladi
// Misol:
// let arr10 = [1, 2, 3, 4]
// console.log(arr10.slice(1, 3)) // [2,3]
// ? Vazifa: oxirgi 2 elementni ajrat
// let arr = [1, 2, 3, 4]
// console.log(arr.slice(-2));

// ! 1️⃣1️⃣ Array sort()
// * Syntax: array.sort()
// *  Vazifasi: arrayni tartiblaydi
// Misol:
// let arr11 = [3, 1, 4, 2]
// arr11.sort()
// console.log(arr11) // [1,2,3,4]
//?  Vazifa
// sort default holati str bn birga ishlaydi
// let words = ["JS", "JavaScript", "HTML", "CSS"];
// let alf =words.sort()
// console.log(alf);
// let sr = words.sort((a,b)=>b.length-a.length)
// console.log(sr);

// 1) Alfavit bo‘yicha sort qil
// 2) Uzunligiga qarab sort qil

// let nums = [7, 3, 12, 1, 9];

// let ta = nums.slice().sort((a, b) => a - b); // o‘sish tartibi
// let tes = nums.slice().sort((a, b) => b - a); // kamayish tartibi

// console.log(ta);   // [1, 3, 7, 9, 12]
// console.log(tes);  // [12, 9, 7, 3, 1]
// console.log(nums); // [7, 3, 12, 1, 9]

// 1) o‘sish tartibida sort qil
// 2) kamayish tartibida sort qil

// ! 1️⃣2️⃣ Array reverse()
// * Vazifasi: arrayni teskari qiladi
// * Syntax: array.reverse()
// Misol:
// let arr12 = [1, 2, 3]
// arr12.reverse()
// console.log(arr12) // [3,2,1]
// Vazifa: arrayni teskari tartibga o‘tkaz
// let arr = ["Akhror","Sevara"]
// arr.reverse()
// console.log(arr);

// ! 1️⃣3️⃣ Array forEach()
// * Vazifasi: har bir element uchun amal bajaradi
// * Syntax: array.forEach(callback)
// Misol:
// let arr13 = [1, 2, 3]
// arr13.forEach(num => console.log(num * 2))
// Vazifa: har bir elementni ekranga chiqar
// let arr13 = [1, 2, 3];
// arr13.forEach((item) => console.log(item));

// ! 1️⃣4️⃣ Array map()
// * Vazifasi: yangi array qaytaradi
// * Syntax: array.map(callback)
// Misol:
// let arr14 = [1, 2, 3]
// let mapped = arr14.map(num => num + 1)
// console.log(mapped) // [2,3,4]
// ? Vazifa: sonlarni kvadrat qil
//  let arr14 = [1, 2, 3]
//  let mapped =arr14.map((item)=>item*2)
//  console.log(mapped);

// ! 1️⃣5️⃣ Array filter()
// * Vazifasi: shartga mos elementlarni ajratadi
// * Syntax: array.filter(callback)
// Misol:
// let arr15 = [1, 2, 3, 4]
// let filtered = arr15.filter(num => num > 2)
// console.log(filtered) // [3,4]
// ? Vazifa: juft sonlarni ajrat
// let arr15 = [1, 2, 3, 4, 6, 8];
// let filter = arr15.filter((num) => {
//   return num % 2 === 0
// })
// console.log(filter);

// ! 1️⃣6️⃣ Array reduce()
// * Vazifasi: arrayni bitta qiymatga keltiradi
// * Syntax: array.reduce((total, value) => {}, initialValue)
// Misol:
// let arr16 = [1, 2, 3]
// let sum = arr16.reduce((a, b) => a + b, 0)
// console.log(sum) // 6
// ? Vazifa: array yig‘indisini top
// let arr = [93, 563, 13];
// let sum = arr.reduce((a, b) => a + b, 0);
// console.log(sum); 
// ! 1️⃣7️⃣ Array every()
// * Vazifasi: hamma element shartga mosligini tekshiradi
// * Syntax: array.every(callback)
// Misol:
// let arr17 = [2, 4, 6]
// console.log(arr17.every(num => num % 2 === 0)) // true
// ? Vazifa: hamma son musbatmi tekshir
// let arr17 = [1, -3, 9];
// console.log(arr17.some((num) => num > 0));
// ! 1️⃣8️⃣ Array some()
// * Vazifasi: kamida bittasi mos bo‘lsa true
// * Syntax: array.some(callback)
// Misol:
// let arr18 = [1, 3, 6]
// console.log(arr18.some(num => num % 2 === 0)) // true
// ? Vazifa: kamida bitta manfiy son bormi tekshir
// let arr18 = [1, -3, 9];
// console.log(arr18.some((num) => num < 0));
// ! 1️⃣9️⃣ Array indexOf()
// * Vazifasi: element indeksini qaytaradi
// * Syntax: array.indexOf(value)
// Misol:❤️❤️
// let arr19 = ["a", "b", "c"]
// console.log(arr19.indexOf("b")) // 1
// ? Vazifa: arrayda berilgan so‘z indeksini top
//  let arr19 = ["akhror", "uuu", "cccc"]
//  console.log(arr19.indexOf("cccc"))
// ! 2️⃣0️⃣ Array includes()
// * Vazifasi: element bor-yo‘qligini tekshiradi
// * Syntax: array.includes(value)
// Misol:
// let arr20 = [1, 2, 3]
// console.log(arr20.includes(2)) // true
// ? Vazifa: 100 borligini tekshir
//  let arr= [100, 2, 7]
//  console.log(arr.includes(100))
// ! 2️⃣1️⃣ Array find()
// * Vazifasi: shartga mos birinchi elementni topadi
// * Syntax: array.find(callback)
// Misol:
// let arr21 = [5, 10, 15]
// console.log(arr21.find(num => num > 8)) // 10
// ? Vazifa: 20 dan katta birinchi sonni top
let arr21 = [12, 89, 32];
console.log(arr21.find((num) => num < 20));
// ! 2️⃣2️⃣ Array findIndex()
// * Vazifasi: shartga mos element indeksini topadi
// * Syntax: array.findIndex(callback)
// Misol:
// let arr22 = [5, 10, 15]
// console.log(arr22.findIndex(num => num > 8)) // 1
// ? Vazifa: 50 dan katta element indeksini top
// let arr22 = [700, 70, 16]
// console.log(arr22.findIndex(num => num <50))
// ! 2️⃣3️⃣ Array fill()
// * Vazifasi: arrayni bitta qiymat bilan to‘ldiradi
// * Syntax: array.fill(value)
// // Misol:
// let arr23 = [1, 2, 3]
// arr23.fill(0)
// console.log(arr23) // [0,0,0]
// Vazifa: arrayni 5 bilan to‘ldir
//  let arr23 = [1, 2, 3]
//  arr23.fill(5)
//  console.log(arr23);
