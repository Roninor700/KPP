// Демонстрація інтерфейсу Web API navigator
var rows = [
  ['userAgent', navigator.userAgent, 'Рядок User-Agent браузера'],
  ['language', navigator.language, 'Основна мова інтерфейсу'],
  ['languages', (navigator.languages || []).join(', '), 'Список бажаних мов'],
  ['platform', navigator.platform, 'Платформа (ОС)'],
  ['onLine', navigator.onLine, 'Чи є з\'єднання з мережею (подія online/offline)'],
  ['cookieEnabled', navigator.cookieEnabled, 'Чи увімкнено cookie'],
  ['hardwareConcurrency', navigator.hardwareConcurrency, 'Кількість логічних ядер процесора'],
  ['deviceMemory', navigator.deviceMemory, 'Приблизний обсяг ОЗП, ГБ (лише Chromium)'],
  ['maxTouchPoints', navigator.maxTouchPoints, 'Максимум одночасних дотиків (сенсорний екран)'],
  ['connection.effectiveType', navigator.connection ? navigator.connection.effectiveType : undefined, 'Тип з\'єднання (4g, 3g…)'],
  ['serviceWorker', 'serviceWorker' in navigator, 'ServiceWorkerContainer — реєстрація SW (лише HTTPS/localhost)'],
  ['geolocation', 'geolocation' in navigator, 'Геолокація користувача'],
  ['mediaDevices', 'mediaDevices' in navigator, 'Доступ до камери/мікрофона/екрана'],
  ['clipboard', 'clipboard' in navigator, 'Робота з буфером обміну'],
  ['storage', 'storage' in navigator, 'StorageManager — квоти сховища'],
  ['permissions', 'permissions' in navigator, 'Перевірка дозволів'],
  ['vibrate()', 'vibrate' in navigator, 'Вібрація пристрою (мобільні)'],
  ['share()', 'share' in navigator, 'Web Share API — системне "Поділитися"'],
  ['sendBeacon()', 'sendBeacon' in navigator, 'Надсилання даних на сервер при закритті сторінки'],
  ['isSecureContext', window.isSecureContext, 'Безпечний контекст (потрібен для SW)']
];

var tbody = document.getElementById('nav-table');
rows.forEach(function (r) {
  var tr = document.createElement('tr');
  var val = r[1];
  var cls = val === true ? 'ok' : val === false || val === undefined ? 'no' : '';
  tr.innerHTML = '<td><code>navigator.' + r[0] + '</code></td><td class="' + cls + '"></td><td>' + r[2] + '</td>';
  tr.children[1].textContent = String(val);
  tbody.appendChild(tr);
});

var out = document.getElementById('result');
function show(text) { out.textContent = text; }

window.addEventListener('online', function () { show('Подія online: з\'єднання відновлено'); });
window.addEventListener('offline', function () { show('Подія offline: немає мережі'); });

document.getElementById('geo').onclick = function () {
  if (!navigator.geolocation) return show('Геолокація не підтримується');
  navigator.geolocation.getCurrentPosition(
    function (p) { show('Широта: ' + p.coords.latitude + ', довгота: ' + p.coords.longitude); },
    function (e) { show('Помилка: ' + e.message); }
  );
};
document.getElementById('vibrate').onclick = function () {
  show(navigator.vibrate ? 'vibrate: ' + navigator.vibrate(200) : 'Вібрація не підтримується');
};
document.getElementById('share').onclick = function () {
  if (!navigator.share) return show('Web Share API не підтримується');
  navigator.share({ title: 'PWA', url: location.href })
    .then(function () { show('Поділились!'); })
    .catch(function (e) { show('Скасовано: ' + e.message); });
};
