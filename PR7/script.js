// Практична робота №7. Object.keys/values, деструктуризація

// ---------- Завдання 1. Підсумуйте властивості ----------
function sumSalaries(salaries) {
  let sum = 0;
  for (let salary of Object.values(salaries)) {
    sum += salary;
  }
  return sum; // для порожнього об'єкта — 0
}

let salaries = {
  "Іван": 100,
  "Петро": 300,
  "Марія": 250
};
console.log("Завдання 1:", sumSalaries(salaries)); // 650
console.log("Завдання 1 (порожній):", sumSalaries({})); // 0

// ---------- Завдання 2. Порахуйте властивості ----------
const count = obj => Object.keys(obj).length;

let user = {
  name: "Іван",
  age: 30
};
console.log("Завдання 2:", count(user)); // 2

// ---------- Завдання 3. Деструктуроване присвоєння ----------
let user2 = { name: "Іван", years: 30 };

let { name, years: age, isAdmin = false } = user2;

console.log("Завдання 3:", name);    // Іван
console.log("Завдання 3:", age);     // 30
console.log("Завдання 3:", isAdmin); // false
