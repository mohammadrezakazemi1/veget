const { app, BrowserWindow, ipcMain, screen, Tray, Menu, nativeImage } = require('electron');
const path = require('path');
const fs = require('fs');

let win;
let tray;
const dataFile = () => path.join(app.getPath('userData'), 'koobo-data.json');
function readData() {
  try { return JSON.parse(fs.readFileSync(dataFile(), 'utf8')); }
  catch { return { habits: [], tasks: [], income: [], goal: 10000000, theme: 'violet', opacity: 1 }; }
}
function writeData(data) {
  fs.mkdirSync(path.dirname(dataFile()), { recursive: true });
  fs.writeFileSync(dataFile(), JSON.stringify(data, null, 2), 'utf8');
}
function createWindow() {
  const { workArea } = screen.getPrimaryDisplay();
  win = new BrowserWindow({
    width: 1120, height: 760, minWidth: 360, minHeight: 300,
    x: Math.max(0, workArea.x + workArea.width - 1160), y: workArea.y + 70,
    frame: false, transparent: true, backgroundColor: '#00000000',
    alwaysOnTop: true, resizable: true, show: false,
    hasShadow: false, skipTaskbar: false,
    webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, nodeIntegration: false }
  });
  win.loadFile(path.join(__dirname, 'index.html'));
  win.once('ready-to-show', () => win.show());
  win.on('closed', () => { win = null; });
}
app.whenReady().then(() => {
  app.setLoginItemSettings({ openAtLogin: true, openAsHidden: false });
  createWindow();
  const icon = nativeImage.createEmpty();
  tray = new Tray(icon);
  tray.setToolTip('koobo.vision');
  tray.setContextMenu(Menu.buildFromTemplate([
    { label: 'Show koobo.vision', click: () => { if (!win) createWindow(); else win.show(); } },
    { label: 'Quit', click: () => app.quit() }
  ]));
  tray.on('double-click', () => win && win.show());
});
app.on('window-all-closed', e => { /* keep app resident in tray */ });
app.on('activate', () => { if (!win) createWindow(); });
ipcMain.handle('data:load', () => readData());
ipcMain.handle('data:save', (_, data) => { writeData(data); return true; });
ipcMain.on('window:minimize', () => win && win.minimize());
ipcMain.on('window:close', () => win && win.hide());
ipcMain.on('window:toggle-top', () => win && win.setAlwaysOnTop(!win.isAlwaysOnTop()));
ipcMain.on('app:quit', () => app.quit());
