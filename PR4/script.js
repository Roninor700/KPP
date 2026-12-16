// Практична робота №4. Рядки

// ---------- Завдання 1. Перший символ у верхній регістр ----------
function ucFirst(str) {
  if (!str) return str;
  return str[0].toUpperCase() + str.slice(1);
}

console.log("Завдання 1:", ucFirst("василь")); // "Василь"

// ---------- Завдання 2. Перевірка на спам ----------
function checkSpam(str) {
  let lowerStr = str.toLowerCase();
  return lowerStr.includes("росі") || lowerStr.includes("xxx");
}

console.log("Завдання 2:", checkSpam("поїхати до росії")); // true
console.log("Завдання 2:", checkSpam("free xxxxx"));       // true
console.log("Завдання 2:", checkSpam("innocent rabbit"));  // false

// ---------- Завдання 3. Урізання тексту ----------
function truncate(str, maxlength) {
  return str.length > maxlength
    ? str.slice(0, maxlength - 1) + "…"
    : str;
}

console.log("Завдання 3:", truncate("Що я хотів би розповісти на цю тему:", 20)); // "Що я хотів би розпо…"
console.log("Завдання 3:", truncate("Всім привіт!", 20));                       // "Всім привіт!"

// ---------- Завдання 4. Перенесення на інший рядок ----------
// Розбиває рядок на рядки по 3 слова, якщо слів більше 3
function strikeStr(str) {
  let words = str.split(" ");
  if (words.length <= 3) return str;

  let lines = [];
  for (let i = 0; i < words.length; i += 3) {
    lines.push(words.slice(i, i + 3).join(" "));
  }
  return lines.join(" \n ");
}

console.log("Завдання 4:", strikeStr("Що я хотів би розповісти на цю тему:"));
// "Що я хотів \n би розповісти на \n цю тему:"
console.log("Завдання 4:", strikeStr("Всім привіт!")); // "Всім привіт!"
