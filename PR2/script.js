// Практична робота №2. Об'єкти

// ---------- Завдання 1 ----------
let user = {};
user.name = "Марк";
user.surname = "Сміт";
user.name = "Тарас";
delete user.name;
console.log("Завдання 1:", user); // { surname: "Сміт" }

// ---------- Завдання 2. Перевірка на пустий об'єкт ----------
function isEmpty(obj) {
  for (let key in obj) {
    // якщо цикл почався — властивість є
    return false;
  }
  return true;
}

let schedule = {};
console.log("Завдання 2:", isEmpty(schedule)); // true
schedule["8:30"] = "Вставай";
console.log("Завдання 2:", isEmpty(schedule)); // false

// ---------- Завдання 3. Сума властивостей об'єкта ----------
let salaries = {
  Jarik: 1000,
  Anna: 1600,
  Miko: 1300
};

let sum = 0;
for (let key in salaries) {
  sum += salaries[key];
}
console.log("Завдання 3:", sum); // 3900

// ---------- Завдання 4. Помножте числові значення на 2 ----------
function multiplyNumeric(obj) {
  for (let key in obj) {
    if (typeof obj[key] === "number") {
      obj[key] *= 2;
    }
  }
}

let menu = {
  width: 200,
  height: 300,
  title: "Моє меню"
};
multiplyNumeric(menu);
console.log("Завдання 4:", menu); // { width: 400, height: 600, title: "Моє меню" }
