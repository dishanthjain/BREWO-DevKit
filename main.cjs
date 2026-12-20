const { app, BrowserWindow, ipcMain, clipboard, dialog, session } = require('electron');
const path = require('node:path');
const fs = require('node:fs/promises');
const createWindow = () => {
  const win = new BrowserWindow({
    width: 1440, height: 920, minWidth: 760, minHeight: 560,
    backgroundColor: '#101216', title: 'BREWO DevKit', autoHideMenuBar: true,
    webPreferences: { preload: path.join(__dirname, 'preload.cjs'), contextIsolation: true, nodeIntegration: false, sandbox: true, webSecurity: true }
  });
  win.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
  win.webContents.on('will-navigate', (event) => event.preventDefault());
  win.loadFile(path.join(__dirname, 'app', 'index.html'));
};
app.whenReady().then(() => {
  session.defaultSession.setPermissionRequestHandler((_wc, _permission, cb) => cb(false));
  session.defaultSession.webRequest.onBeforeRequest({urls: ['http://*/*','https://*/*','ws://*/*','wss://*/*']}, (_details, cb) => cb({cancel: true}));
  ipcMain.handle('devkit:copy', (_event, value) => {
    if (typeof value !== 'string' || value.length > 5_000_000) throw Error('Invalid clipboard content.');
    clipboard.writeText(value); return true;
  });
  ipcMain.handle('devkit:save', async (event, content, fileName) => {
    if (typeof content !== 'string' || content.length > 5_000_000) throw Error('Invalid file content.');
    const name = path.basename(String(fileName || 'output.txt')).replace(/[^a-zA-Z0-9._-]/g, '_');
    const result = await dialog.showSaveDialog(BrowserWindow.fromWebContents(event.sender), {defaultPath: name});
    if (result.canceled || !result.filePath) return false;
    await fs.writeFile(result.filePath, content, 'utf8'); return true;
  });
  createWindow();
  app.on('activate', () => {if (!BrowserWindow.getAllWindows().length) createWindow();});
});
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
