// Практична робота №6. Set і Map

// ---------- Завдання 1. Унікальні елементи масиву ----------
function unique(arr) {
  return Array.from(new Set(arr));
}

let values = ["Hare", "Krishna", "Hare", "Krishna",
  "Krishna", "Krishna", "Hare", "Hare", ":-O"
];
console.log("Завдання 1:", unique(values).join(", ")); // Hare, Krishna, :-O

// ---------- Завдання 2. Відфільтруйте анаграми ----------
function aclean(arr) {
  let map = new Map();

  for (let word of arr) {
    // відсортовані літери — ключ: "nap" і "PAN" -> "anp"
    let sorted = word.toLowerCase().split("").sort().join("");
    if (!map.has(sorted)) map.set(sorted, word);
  }
  return Array.from(map.values());
}

let arr = ["nap", "teachers", "cheaters", "PAN", "ear", "era", "hectares"];
console.log("Завдання 2:", aclean(arr).join(",")); // nap,teachers,ear

// ---------- Завдання 3. Кількість входжень елементів ----------
function countOccurrences(arr) {
  let map = new Map();
  for (let item of arr) {
    map.set(item, (map.get(item) || 0) + 1);
  }
  return map;
}

const numbers = [1, 2, 3, 4, 2, 1, 3, 5, 6, 5];
const result = countOccurrences(numbers);
console.log("Завдання 3:", result); // Map { 1 => 2, 2 => 2, 3 => 2, 4 => 1, 5 => 2, 6 => 1 }

// ---------- Завдання 4. Перевірка на унікальність ----------
function areAllUnique(arr) {
  return new Set(arr).size === arr.length;
}

console.log("Завдання 4:", areAllUnique([1, 2, 3, 4, 5]));    // true
console.log("Завдання 4:", areAllUnique([1, 2, 3, 2, 4, 5])); // false
