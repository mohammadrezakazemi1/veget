const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('koobo', {
  load: () => ipcRenderer.invoke('data:load'),
  save: data => ipcRenderer.invoke('data:save', data),
  hide: () => ipcRenderer.send('window:hide'),
  pin: () => ipcRenderer.send('window:pin')
});
