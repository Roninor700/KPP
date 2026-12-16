const { app, BrowserWindow } = require('electron');
const path = require('node:path');
const os = require('os-utils');   // бібліотека для зчитування CPU / пам'яті
const nodeOs = require('os');     // вбудований модуль Node.js (для інформації про систему)

if (require('electron-squirrel-startup')) {
  app.quit();
}

// !Самостійно: інформація про поточну систему в консоль
function printSystemInfo() {
  const cpus = nodeOs.cpus();
  console.log('===== Інформація про систему =====');
  console.log('Платформа:          ' + os.platform() + ' (' + nodeOs.type() + ' ' + nodeOs.release() + ')');
  console.log('Архітектура:        ' + nodeOs.arch());
  console.log("Ім'я комп'ютера:    " + nodeOs.hostname());
  console.log('Користувач:         ' + nodeOs.userInfo().username);
  console.log('Процесор:           ' + (cpus[0] ? cpus[0].model : 'невідомо'));
  console.log('Кількість ядер:     ' + os.cpuCount());
  console.log('Частота (MHz):      ' + (cpus[0] ? cpus[0].speed : 'невідомо'));
  console.log('Усього пам\'яті (GB): ' + (os.totalmem() / 1024).toFixed(2));
  console.log('Вільно пам\'яті (GB): ' + (os.freemem() / 1024).toFixed(2));
  console.log('Час роботи системи: ' + (os.sysUptime() / 3600).toFixed(2) + ' год');
  console.log('Домашній каталог:   ' + nodeOs.homedir());
  console.log('==================================');
}

const createWindow = () => {
  const mainWindow = new BrowserWindow({
    width: 1000,
    height: 400,
    icon: path.join(__dirname, 'icon.png'),
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      nodeIntegration: true,
    },
  });

  mainWindow.loadFile(path.join(__dirname, 'index.html'));

  // Інструменти розробника вимкнено
  // mainWindow.webContents.openDevTools();
  mainWindow.webContents.on('devtools-opened', () => {
    mainWindow.webContents.closeDevTools();
  });

  printSystemInfo();

  // Оновлення даних кожну секунду
  const timer = setInterval(() => {
    os.cpuUsage(function (v) {
      if (mainWindow.isDestroyed()) return;
      console.log('CPU Usage (%): ' + v * 100);
      mainWindow.webContents.send('cpu', v * 100);
      console.log('Mem Usage (%): ' + os.freememPercentage() * 100);
      mainWindow.webContents.send('mem', os.freememPercentage() * 100);
      console.log('Total Mem (GB): ' + os.totalmem() / 1024);
      mainWindow.webContents.send('total-mem', os.totalmem() / 1024);
    });
  }, 1000);

  mainWindow.on('closed', () => clearInterval(timer));
};

app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
