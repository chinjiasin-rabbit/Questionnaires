const { app, BrowserWindow, dialog } = require('electron');
const path = require('path');

// Check if running in development or production
const isDev = !app.isPackaged;

async function createWindow() {
  // Show confirmation dialog only in production mode
  if (!isDev) {
    const result = await dialog.showMessageBox({
      type: 'question',
      buttons: ['Yes', 'No'],
      defaultId: 0,
      title: 'AOI Questionnaire',
      message: 'Do you want to run AOI Questionnaire on your PC?',
      detail: 'This application will help you complete questionnaires.'
    });

    // If user clicks "No" (button index 1), quit the app
    if (result.response === 1) {
      app.quit();
      return;
    }
  }

  const win = new BrowserWindow({
    width: 1200,
    height: 800,
    icon: isDev 
      ? path.join(__dirname, 'assets/icon.png')  // Development: use PNG
      : path.join(__dirname, 'assets/icon.ico'), // Production: use ICO
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true
    }
  });

  if (isDev) {
    // Development mode - load from Vite dev server
    win.loadURL('http://localhost:5173');
    win.webContents.openDevTools();
  } else {
    // Production mode - load from dist folder
    win.loadFile(path.join(__dirname, 'dist/index.html'));
  }

  // Handle window closed event
  win.on('closed', () => {
    // Dereference the window object
  });
}

// Create window when app is ready
app.whenReady().then(() => {
  createWindow();

  // On macOS, re-create window when dock icon is clicked
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

// Quit when all windows are closed (except on macOS)
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

// Prevent multiple instances of the app
const gotTheLock = app.requestSingleInstanceLock();

if (!gotTheLock) {
  app.quit();
} else {
  app.on('second-instance', () => {
    // Someone tried to run a second instance, focus our window
    const windows = BrowserWindow.getAllWindows();
    if (windows.length) {
      const win = windows[0];
      if (win.isMinimized()) win.restore();
      win.focus();
    }
  });
}