const { app, BrowserWindow } = require('electron');
const path = require('node:path');
const os = require('os-utils');
const nodeOs = require('os');

// Handle creating/removing shortcuts on Windows when installing/uninstalling.
if (require('electron-squirrel-startup')) {
  app.quit();
}

const createWindow = () => {
  // Create the browser window.
  const mainWindow = new BrowserWindow({
    width: 1000,
    height: 400,
    icon: path.join(__dirname, 'icon.png'),
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      nodeIntegration: true,
    },
  });

  // and load the index.html of the app.
  mainWindow.loadFile(path.join(__dirname, 'index.html'));

  // DevTools вимкнено
  // mainWindow.webContents.openDevTools();
  mainWindow.webContents.on('devtools-opened', () => {
    mainWindow.webContents.closeDevTools();
  });

  // Самостійно: інформація про систему в консоль
  console.log('Платформа: ' + os.platform());
  console.log('Процесор: ' + nodeOs.cpus()[0].model);
  console.log('Кількість ядер: ' + os.cpuCount());
  console.log("Ім'я комп'ютера: " + nodeOs.hostname());
  console.log('Час роботи системи (год): ' + (os.sysUptime() / 3600).toFixed(2));

  // Оновлення даних кожну секунду
  setInterval(() => {
    os.cpuUsage(function (v) {
      console.log('CPU Usage (%): ' + v * 100);
      mainWindow.webContents.send('cpu', v * 100);
      console.log('Mem Usage (%): ' + os.freememPercentage() * 100);
      mainWindow.webContents.send('mem', os.freememPercentage() * 100);
      console.log('Total Mem (GB): ' + os.totalmem() / 1024);
      mainWindow.webContents.send('total-mem', os.totalmem() / 1024);
    });
  }, 1000);
};

// This method will be called when Electron has finished
// initialization and is ready to create browser windows.
app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

// Quit when all windows are closed, except on macOS.
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});