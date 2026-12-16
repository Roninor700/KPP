var title = document.querySelector('.title');
var courseFeatureElements = document.querySelectorAll('.course-feature');
var button = document.querySelector('button');


function animate() {
  title.classList.remove('animate-in');
  for (var i = 0; i < courseFeatureElements.length; i++) {
    courseFeatureElements[i].classList.remove('animate-in');
  }
  button.classList.remove('animate-in');

  setTimeout(function () {
    title.classList.add('animate-in');
  }, 1000);

  setTimeout(function () {
    courseFeatureElements[0].classList.add('animate-in');
  }, 3000);

  setTimeout(function () {
    courseFeatureElements[1].classList.add('animate-in');
  }, 4500);

  setTimeout(function () {
    courseFeatureElements[2].classList.add('animate-in');
  }, 6000);

  setTimeout(function () {
    courseFeatureElements[3].classList.add('animate-in');
  }, 7500);

  setTimeout(function () {
    courseFeatureElements[4].classList.add('animate-in');
  }, 9000);

  setTimeout(function () {
    courseFeatureElements[5].classList.add('animate-in');
  }, 10500);

  setTimeout(function () {
    courseFeatureElements[6].classList.add('animate-in');
  }, 12000);

  setTimeout(function () {
    button.classList.add('animate-in');
  }, 13500);
}

animate();

button.addEventListener('click', function() {
  animate();
});

// ===== Реєстрація Service Worker =====
// Перевіряємо, чи підтримує браузер Service Workers.
// navigator.serviceWorker доступний лише в "безпечному контексті"
// (HTTPS або localhost / 127.0.0.1). Якщо відкрити сайт за адресою
// локальної мережі, напр. http://192.168.0.105:3000, то
// navigator.serviceWorker === undefined, і виклик register() дає помилку
// "Cannot read property 'register' of undefined".
if ('serviceWorker' in navigator) {
  navigator.serviceWorker
    .register('/sw.js')
    .then(function (registration) {
      console.log('Service Worker зареєстровано! Scope:', registration.scope);
    })
    .catch(function (err) {
      console.log('Помилка реєстрації Service Worker:', err);
    });
} else {
  console.log('Service Worker не підтримується (небезпечний контекст або старий браузер)');
}
