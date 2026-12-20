const {contextBridge, ipcRenderer} = require('electron');
contextBridge.exposeInMainWorld('devkit', Object.freeze({
  copy: (text) => ipcRenderer.invoke('devkit:copy', text),
  save: (text, name) => ipcRenderer.invoke('devkit:save', text, name),
  platform: process.platform
}));
