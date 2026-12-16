// Практична робота №3. Функції

// ---------- Завдання 1. Випадкове число від min до max ----------
function random(min, max) {
  return min + Math.random() * (max - min);
}

console.log("Завдання 1:", random(1, 5));
console.log("Завдання 1:", random(1, 5));
console.log("Завдання 1:", random(1, 5));

// ---------- Завдання 2. Перевірка простого числа ----------
function isPrime(n) {
  if (!Number.isInteger(n) || n < 2) return false;
  if (n === 2) return true;
  if (n % 2 === 0) return false;
  for (let i = 3; i * i <= n; i += 2) {
    if (n % i === 0) return false;
  }
  return true;
}

console.log("Завдання 2:", isPrime(17)); // true
console.log("Завдання 2:", isPrime(15)); // false

// ---------- Завдання 3. Сума послідовності чисел (рекурсивно) ----------
function recursiveSum(n) {
  if (n === 0) return 0;
  if (n > 0) return n + recursiveSum(n - 1);   // 1 + 2 + ... + n
  return n + recursiveSum(n + 1);              // -1 + -2 + ... + n
}

console.log("Завдання 3:", recursiveSum(5));  // 15
console.log("Завдання 3:", recursiveSum(-3)); // -6
