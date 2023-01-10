const { app, BrowserWindow } = require('electron');
const path = require('path');
const serve = require('electron-serve');
const loadURL = serve({ directory: './' });
const createWindow = async () => {
  const win = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      preload: path.join(__dirname, 'preload.cjs'),
      nodeIntegration: true, //允许渲染进程使用Nodejs
      contextIsolation: false, //允许渲染进程使用Nodejs
      webSecurity: false,
      enableRemoteModule: true
    }
  });

  await loadURL(win);
  //win.loadURL('http://localhost:5173');
  //win.loadFile('./build/index.html');
  //mainWindow.loadURL(path.join(__dirname, 'build', 'www', 'index.html'));
  //win.webContents.openDevTools();
};
/*
function createWindow() {
  const WEB_FOLDER = '';
  const PROTOCOL = 'file';

  electron.protocol.interceptFileProtocol(PROTOCOL, (request, callback) => {
    // // Strip protocol
    let url = request.url.substr(PROTOCOL.length + 1);

    // Build complete path for node require function
    url = path.join(__dirname, WEB_FOLDER, url);

    // Replace backslashes by forward slashes (windows)
    // url = url.replace(/\\/g, '/');
    url = path.normalize(url);

    console.log(url);
    callback({ path: url });
  });

  // Create the browser window.
  mainWindow = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      nodeIntegration: true,
      webSecurity: false
    }
  });

  // and load the index.html of the app.
  mainWindow.loadURL(
    url.format({
      pathname: 'index.html',
      protocol: PROTOCOL + ':',
      slashes: true
    })
  );
}*/

app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
