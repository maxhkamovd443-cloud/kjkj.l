const userName = prompt("Ismingizni kiriting:");
const userAge = prompt("Yoshingizni kiriting:");

console.log(`Foydalanuvchi: ${userName}, Yoshi; ${userAge}`);

alert(`Salom, ${userName}! Siz ${userAge} yoshdasiz.`);

if (userAge >= 18) {
  alert("Siz voyaga yetgansiz.");
} else {
  alert("Siz hali voyaga yetmagansiz.");
}

const user = {
  name: userName,
  age: Number(userAge),
  isAdult: userAge >= 18
};

let name = prompt("Ismingizni kiriting:").trim();
let birthYear = Number(prompt("Tug‘ilgan yilingizni kiriting:"));

let currentYear = new Date().getFullYear();

let age = currentYear - birthYear;

let userID = Math.floor(Math.random() * 10000);


let upperName = name.toUpperCase();


let category;
if (age < 12) {
  category = "qirol";
} else if (age < 18) {
  category = "o‘smir";
} else if (age < 60) {
  category = " qirolsiz";
} else {
  category = " qirolsiz";
}

alert(
`  Salom, ${upperName}!\nSizning yoshingiz: ${age} yosh.\nToifangiz: ${category}.\nID raqamingiz: ${userID}`
);222