// Практична робота №5. Масиви

// ---------- Завдання 1. Операції з масивами ----------
let styles = ["Jazz", "Blues"];
console.log("Завдання 1:", styles.join(", "));

styles.push("Rock-n-Roll");
console.log("Завдання 1:", styles.join(", "));

styles[Math.floor((styles.length - 1) / 2)] = "Classics";
console.log("Завдання 1:", styles.join(", "));

console.log("Завдання 1: видалено —", styles.shift());
console.log("Завдання 1:", styles.join(", "));

styles.unshift("Rap", "Reggae");
console.log("Завдання 1:", styles.join(", "));

// ---------- Завдання 2. Сума введених чисел ----------
function sumInput() {
  let numbers = [];

  while (true) {
    let value = prompt("Введіть число", 0);

    // зупиняємось при "Скасувати", порожньому рядку або не числі
    if (value === "" || value === null || !isFinite(value)) break;

    numbers.push(+value);
  }

  let sum = 0;
  for (let number of numbers) {
    sum += number;
  }
  return sum;
}

// Запуск лише в браузері (там, де є prompt)
if (typeof prompt === "function") {
  alert("Завдання 2. Сума: " + sumInput());
}

// ---------- Завдання 3. Максимальний підмасив ----------
// Алгоритм Кадане — O(n)
function getMaxSubSum(arr) {
  let maxSum = 0;
  let partialSum = 0;

  for (let item of arr) {
    partialSum += item;
    maxSum = Math.max(maxSum, partialSum);
    if (partialSum < 0) partialSum = 0;
  }
  return maxSum;
}

console.log("Завдання 3:", getMaxSubSum([-1, 2, 3, -9]));         // 5
console.log("Завдання 3:", getMaxSubSum([2, -1, 2, 3, -9]));      // 6
console.log("Завдання 3:", getMaxSubSum([-1, 2, 3, -9, 11]));     // 11
console.log("Завдання 3:", getMaxSubSum([-2, -1, 1, 2]));         // 3
console.log("Завдання 3:", getMaxSubSum([100, -9, 2, -3, 5]));    // 100
console.log("Завдання 3:", getMaxSubSum([1, 2, 3]));              // 6
console.log("Завдання 3:", getMaxSubSum([-1, -2, -3]));           // 0
