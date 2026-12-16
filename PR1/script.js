// Практична робота №1. Завдання 1 — логін і пароль (вкладені if)

let login = prompt("Хто там?", "");

if (login === "Admin") {
  let password = prompt("Пароль?", "");

  if (password === "Господар") {
    alert("Ласкаво просимо!");
  } else if (password === "" || password === null) {
    alert("Скасовано");
  } else {
    alert("Неправильний пароль");
  }
} else if (login === "" || login === null) {
  alert("Скасовано");
} else {
  alert("Я вас не знаю");
}
