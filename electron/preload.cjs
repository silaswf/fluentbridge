/**
 * @file electron/preload.cjs
 * @description Script preload Electron (contextBridge): expõe APIs seguras de plataforma, notificações nativas, ações da bandeja e versão para o renderer sem expor Node.js direto.
 * @exports fluentBridgeDesktop
 */
const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('fluentBridgeDesktop', {
  isElectron: true,
  downloadAndInstallUpdate: (url, version, expectedSha256) =>
    ipcRenderer.invoke('fb:download-and-install', { url, version, expectedSha256 }),
  openExternal: (url) => ipcRenderer.invoke('fb:open-external', url),
  notifyDesktop: (title, body) => ipcRenderer.invoke('fb:notify', { title, body }),
  onTrayAction: (callback) => {
    const listener = (_event, action) => callback(action);
    ipcRenderer.on('fb:tray-action', listener);
    return () => ipcRenderer.removeListener('fb:tray-action', listener);
  },
  onUpdateProgress: (callback) => {
    const listener = (_event, data) => callback(data);
    ipcRenderer.on('fb:update-progress', listener);
    return () => ipcRenderer.removeListener('fb:update-progress', listener);
  },
});
