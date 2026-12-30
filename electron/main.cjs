/**
 * @file electron/main.cjs
 * @description Processo principal Electron (Desktop Windows): cria a BrowserWindow segura, configura permissões de microfone, System Tray, Jump List, notificações nativas e auto-updater.
 * @exports mainWindow
 */
const { app, BrowserWindow, ipcMain, Menu, Notification, session, shell, Tray } = require('electron');
const fs = require('fs');
const https = require('https');
const path = require('path');
const { spawn } = require('child_process');
const { isAllowedUpdateUrl, parseSha256ChecksumFile, verifyBufferSha256 } = require('./updaterSecurity.cjs');

let mainWindow = null;
let tray = null;

function extractActionFromArgv(argv) {
  if (!Array.isArray(argv)) return null;
  for (const arg of argv) {
    if (typeof arg === 'string' && arg.startsWith('--action=')) {
      const action = arg.slice('--action='.length).trim();
      if (action) return action;
    }
  }
  return null;
}

const allowedExternalHosts = [
  'accounts.google.com',
  'meet.google.com',
  'calendar.google.com',
  'github.com',
  'fluentbridge.pages.dev',
];

function isAllowedExternalUrl(rawUrl) {
  if (typeof rawUrl !== 'string' || !rawUrl.trim()) return false;
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:') return false;
    const host = parsed.hostname.toLowerCase();
    return (
      allowedExternalHosts.includes(host) ||
      host.endsWith('.supabase.co') ||
      host.endsWith('.workers.dev') ||
      host.endsWith('.fluentbridge.pages.dev')
    );
  } catch {
    return false;
  }
}

const gotSingleInstanceLock = typeof app?.requestSingleInstanceLock === 'function'
  ? app.requestSingleInstanceLock()
  : true;

if (!gotSingleInstanceLock) {
  app.quit();
} else if (typeof app?.on === 'function') {
  app.on('second-instance', (_event, argv) => {
    const action = extractActionFromArgv(argv);
    if (action) {
      focusAndSendTrayAction(action);
    } else if (mainWindow && !mainWindow.isDestroyed()) {
      if (mainWindow.isMinimized()) mainWindow.restore();
      mainWindow.show();
      mainWindow.focus();
    }
  });
}

function createWindow() {
  const win = new BrowserWindow({
    width: 1280,
    height: 820,
    minWidth: 960,
    minHeight: 680,
    autoHideMenuBar: true,
    title: 'FluentBridge',
    icon: path.join(__dirname, '..', 'build', 'icon.png'),
    webPreferences: {
      preload: path.join(__dirname, 'preload.cjs'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });

  win.webContents.setWindowOpenHandler(({ url }) => {
    // AUD-P1-10: abre apenas destinos HTTPS permitidos no navegador padrão do sistema (nunca janelas filhas)
    if (isAllowedExternalUrl(url)) {
      void shell.openExternal(url);
    }
    return { action: 'deny' };
  });
  win.webContents.on('will-navigate', (event, navUrl) => {
    if (typeof navUrl === 'string' && !navUrl.startsWith('file://')) {
      event.preventDefault();
      // AUD-P1-10: permite abrir fluxos OAuth Google/Supabase no navegador padrão do sistema
      if (isAllowedExternalUrl(navUrl)) {
        void shell.openExternal(navUrl);
      }
    }
  });

  mainWindow = win;
  win.loadFile(path.join(__dirname, '..', 'dist', 'index.html'));
  const startupAction = extractActionFromArgv(process.argv);
  if (startupAction) {
    win.webContents.once('did-finish-load', () => {
      focusAndSendTrayAction(startupAction);
    });
  }
  win.on('closed', () => {
    if (mainWindow === win) mainWindow = null;
  });
}

function sendProgress(percent, status) {
  if (mainWindow && !mainWindow.isDestroyed()) {
    mainWindow.webContents.send('fb:update-progress', { percent, status });
  }
}

function focusAndSendTrayAction(action) {
  try {
    if (!mainWindow || mainWindow.isDestroyed()) {
      createWindow();
    }
    if (mainWindow && !mainWindow.isDestroyed()) {
      if (mainWindow.isMinimized()) mainWindow.restore();
      mainWindow.show();
      mainWindow.focus();
      mainWindow.webContents.send('fb:tray-action', action);
    }
  } catch {
    // Ignore tray action errors in headless environments
  }
}

function setupTrayAndJumpList() {
  try {
    if (typeof Tray === 'function' && typeof Menu?.buildFromTemplate === 'function') {
      const iconPath = path.join(__dirname, '..', 'build', 'icon.png');
      tray = new Tray(iconPath);
      tray.setToolTip('FluentBridge Academy');
      const contextMenu = Menu.buildFromTemplate([
        {
          label: 'Abrir FluentBridge',
          click: () => focusAndSendTrayAction('open'),
        },
        {
          label: 'Continuar Lição',
          click: () => focusAndSendTrayAction('continue-lesson'),
        },
        {
          label: 'Sala Fixa ao Vivo',
          click: () => focusAndSendTrayAction('live-room'),
        },
        { type: 'separator' },
        {
          label: 'Sair',
          click: () => app.quit(),
        },
      ]);
      tray.setContextMenu(contextMenu);
      tray.on('double-click', () => focusAndSendTrayAction('open'));
    }
  } catch {
    // Ignore Tray creation failures in headless/CI environments
  }

  try {
    if (process.platform === 'win32' && typeof app.setUserTasks === 'function') {
      app.setUserTasks([
        {
          program: process.execPath,
          arguments: '--action=continue-lesson',
          iconPath: process.execPath,
          iconIndex: 0,
          title: 'Continuar Lição',
          description: 'Retomar a última lição no FluentBridge',
        },
        {
          program: process.execPath,
          arguments: '--action=live-room',
          iconPath: process.execPath,
          iconIndex: 0,
          title: 'Sala Fixa ao Vivo',
          description: 'Abrir sua Sala Fixa ao Vivo',
        },
      ]);
    }
  } catch {
    // Ignore Jump List failures on unsupported platforms or headless sessions
  }
}

function downloadFileFollowingRedirects(url, destPath, redirectsLeft = 6) {
  return new Promise((resolve, reject) => {
    if (redirectsLeft <= 0) {
      reject(new Error('Too many redirects while downloading update'));
      return;
    }
    if (!isAllowedUpdateUrl(url)) {
      reject(new Error(`Blocked disallowed update redirect host: ${url}`));
      return;
    }
    const req = https.get(
      url,
      { headers: { 'User-Agent': 'FluentBridge-Desktop-Updater' }, timeout: 30000 },
      (res) => {
        if (
          res.statusCode &&
          res.statusCode >= 300 &&
          res.statusCode < 400 &&
          res.headers.location
        ) {
          res.resume();
          const nextUrl = new URL(res.headers.location, url).toString();
          if (!isAllowedUpdateUrl(nextUrl)) {
            reject(new Error(`Blocked disallowed update redirect target: ${nextUrl}`));
            return;
          }
          downloadFileFollowingRedirects(nextUrl, destPath, redirectsLeft - 1)
            .then(resolve)
            .catch(reject);
          return;
        }
        if (res.statusCode !== 200) {
          res.resume();
          reject(new Error(`HTTP ${res.statusCode} while downloading update`));
          return;
        }

        const totalBytes = Number(res.headers['content-length'] || 0);
        let receivedBytes = 0;
        const fileStream = fs.createWriteStream(destPath);

        res.on('data', (chunk) => {
          receivedBytes += chunk.length;
          if (totalBytes > 0) {
            const pct = Math.min(99, Math.round((receivedBytes / totalBytes) * 100));
            sendProgress(pct, `Baixando instalador (${pct}%)...`);
          } else {
            sendProgress(50, 'Baixando instalador...');
          }
        });

        res.pipe(fileStream);
        fileStream.on('finish', () => {
          fileStream.close(() => {
            sendProgress(100, 'Download concluído! Abrindo instalador...');
            resolve();
          });
        });
        fileStream.on('error', (err) => {
          fs.unlink(destPath, () => reject(err));
        });
      },
    );
    req.on('error', reject);
  });
}

ipcMain.handle('fb:open-external', async (_event, url) => {
  if (typeof url === 'string' && /^https:\/\//i.test(url)) {
    await shell.openExternal(url);
  }
});

ipcMain.handle('fb:notify', async (_event, payload) => {
  try {
    if (typeof Notification?.isSupported === 'function' && !Notification.isSupported()) {
      return { ok: false, error: 'Notifications not supported' };
    }
    const title = String(payload?.title || 'FluentBridge');
    const body = String(payload?.body || '');
    const iconPath = path.join(__dirname, '..', 'build', 'icon.png');
    const notif = new Notification({ title, body, icon: iconPath });
    notif.on('click', () => focusAndSendTrayAction('open'));
    notif.show();
    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'Notification failed',
    };
  }
});

ipcMain.handle('fb:download-and-install', async (_event, payload) => {
  const url = payload?.url;
  const version = String(payload?.version || 'latest').replace(/[^0-9A-Za-z._-]/g, '');
  let expectedSha256 = typeof payload?.expectedSha256 === 'string' ? payload.expectedSha256.trim() : '';
  const allowedPrefixes = [
    'https://github.com/silaswf/fluentbridge-releases/releases/',
    'https://github.com/silaswf/fluentbridge/releases/',
  ];
  if (
    typeof url !== 'string' ||
    !isAllowedUpdateUrl(url) ||
    !allowedPrefixes.some((prefix) => url.startsWith(prefix))
  ) {
    return { ok: false, error: 'URL de atualização não autorizada.' };
  }

  const destPath = path.join(
    app.getPath('temp'),
    `FluentBridge-Setup-${version}.exe`,
  );
  const shaPath = `${destPath}.sha256`;

  try {
    if (!expectedSha256) {
      sendProgress(2, 'Obtendo checksum SHA-256 oficial...');
      await downloadFileFollowingRedirects(`${url}.sha256`, shaPath);
      expectedSha256 = parseSha256ChecksumFile(fs.readFileSync(shaPath, 'utf8')) || '';
      try { fs.unlinkSync(shaPath); } catch {}
    }
    if (!/^[a-fA-F0-9]{64}$/.test(expectedSha256)) {
      return { ok: false, error: 'Checksum SHA-256 ausente ou inválido. Atualização abortada por segurança.' };
    }
    sendProgress(5, 'Conectando ao servidor de atualização...');
    await downloadFileFollowingRedirects(url, destPath);
    const check = verifyBufferSha256(fs.readFileSync(destPath), expectedSha256);
    if (!check.ok) {
      try { fs.unlinkSync(destPath); } catch {}
      return { ok: false, error: 'Falha na verificação de integridade SHA-256 do instalador.' };
    }
    const child = spawn(destPath, [], {
      detached: true,
      stdio: 'ignore',
    });
    child.unref();
    setTimeout(() => {
      app.quit();
    }, 900);
    return { ok: true };
  } catch (err) {
    try { if (fs.existsSync(destPath)) fs.unlinkSync(destPath); } catch {}
    try { if (fs.existsSync(shaPath)) fs.unlinkSync(shaPath); } catch {}
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'Falha ao baixar atualização.',
    };
  }
});

app.whenReady().then(() => {
  if (session && session.defaultSession) {
    session.defaultSession.setPermissionRequestHandler(
      (_webContents, permission, callback) => {
        const allowed = ['media', 'audioCapture', 'microphone'].includes(
          permission,
        );
        callback(allowed);
      },
    );

    if (session.defaultSession.setPermissionCheckHandler) {
      session.defaultSession.setPermissionCheckHandler(
        (_webContents, permission) => {
          return ['media', 'audioCapture', 'microphone'].includes(permission);
        },
      );
    }
  }

  createWindow();
  setupTrayAndJumpList();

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
