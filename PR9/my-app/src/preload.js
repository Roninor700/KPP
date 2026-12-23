const electron = require('electron');
const ipcRenderer = electron.ipcRenderer;

// Самостійно: округлення до 2 знаків — toFixed(2)
ipcRenderer.on('cpu', (event, data) => {
  document.getElementById('cpu').innerHTML = data.toFixed(2);
  console.log('cpu', data);
});
ipcRenderer.on('mem', (event, data) => {
  document.getElementById('mem').innerHTML = data.toFixed(2);
  console.log('mem', data);
});
ipcRenderer.on('total-mem', (event, data) => {
  document.getElementById('total-mem').innerHTML = data.toFixed(2);
  console.log('total-mem', data);
});