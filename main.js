const { app, BrowserWindow, session, shell, Menu, dialog } = require('electron');
const path = require('path');

const APP_TITLE = 'kweb-casheir';

// Keep using the same data folder as version 1.0 (named "Cashier"),
// so products, sales, debts and activation survive updates and the rename.
app.setPath('userData', path.join(app.getPath('appData'), 'Cashier'));

Menu.setApplicationMenu(null);

let win = null;

function createWindow() {
  win = new BrowserWindow({
    width: 1280, height: 800, minWidth: 420, minHeight: 600,
    title: APP_TITLE,
    autoHideMenuBar: true, backgroundColor: '#f4f6f5',
    icon: path.join(__dirname, 'build', 'icon.png'),
    webPreferences: { contextIsolation: true, nodeIntegration: false, sandbox: true, autoplayPolicy: 'no-user-gesture-required' }
  });
  win.on('page-title-updated', e => e.preventDefault());
  win.on('closed', () => { win = null; });
  // Links that open a new window (like the Iriun download button) go to the normal browser.
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https:\/\//i.test(url)) shell.openExternal(url);
    return { action: 'deny' };
  });
  win.webContents.on('will-navigate', (e, url) => {
    if (!url.startsWith('file://')) { e.preventDefault(); if (/^https:\/\//i.test(url)) shell.openExternal(url); }
  });
  win.loadFile(path.join(__dirname, 'www', 'index.html'));
}


// Auto-update: checks GitHub Releases when there is internet. Works offline too (the check just fails quietly).
function setupUpdates() {
  if (!app.isPackaged) return;
  let autoUpdater;
  try { autoUpdater = require('electron-updater').autoUpdater; } catch (e) { return; }
  autoUpdater.autoDownload = true;
  autoUpdater.autoInstallOnAppQuit = true;
  autoUpdater.on('error', () => {});
  autoUpdater.on('update-downloaded', () => {
    dialog.showMessageBox(win || undefined, {
      type: 'info',
      title: APP_TITLE,
      message: 'وەشانێکی نوێ ئامادەیە',
      detail: 'بۆ نوێکردنەوە ئەپەکە دووبارە دەکرێتەوە. داتاکانت دەمێنن.',
      buttons: ['ئێستا نوێ بکەرەوە', 'دواتر'],
      defaultId: 0, cancelId: 1
    }).then(r => { if (r.response === 0) autoUpdater.quitAndInstall(true, true); }).catch(() => {});
  });
  const check = () => { try { autoUpdater.checkForUpdates().catch(() => {}); } catch (e) {} };
  setTimeout(check, 15000);
  setInterval(check, 4 * 60 * 60 * 1000);
}

// Only one copy of the app can run. A second launch just brings the first window forward.
if (!app.requestSingleInstanceLock()) {
  app.quit();
} else {
  app.on('second-instance', () => {
    if (win) { if (win.isMinimized()) win.restore(); win.focus(); }
  });
  app.whenReady().then(() => {
    // Allow the camera only (for barcode scanning); deny everything else.
    session.defaultSession.setPermissionRequestHandler((wc, permission, cb) => cb(permission === 'media'));
    session.defaultSession.setPermissionCheckHandler((wc, permission) => permission === 'media');
    createWindow();
    setupUpdates();
    app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
  });
  app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
}
