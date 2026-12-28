const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('koobo', {
  load: () => ipcRenderer.invoke('data:load'),
  save: data => ipcRenderer.invoke('data:save', data),
  minimize: () => ipcRenderer.send('window:minimize'),
  hide: () => ipcRenderer.send('window:close'),
  toggleTop: () => ipcRenderer.send('window:toggle-top'),
  quit: () => ipcRenderer.send('app:quit')
});
