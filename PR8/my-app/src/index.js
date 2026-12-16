const { app, BrowserWindow } = require('electron');
const path = require('node:path');

// Обробка створення/видалення ярликів на Windows під час встановлення
if (require('electron-squirrel-startup')) {
  app.quit();
}

const createWindow = () => {
  // Створюємо вікно браузера
  const mainWindow = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
    },
  });

  // Завантажуємо index.html
  mainWindow.loadFile(path.join(__dirname, 'index.html'));

  // Відкриваємо DevTools
  mainWindow.webContents.openDevTools();
};

// Electron готовий — створюємо вікно
app.whenReady().then(() => {
  createWindow();

  // macOS: створити вікно знову, якщо клікнули по іконці в доку
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

// Закриваємо програму, коли всі вікна закрито (крім macOS)
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
