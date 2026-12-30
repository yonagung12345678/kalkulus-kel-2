const { app, BrowserWindow } = require('electron');
app.whenReady().then(() => {
  const win = new BrowserWindow({ width: 1100, height: 720, backgroundColor: '#04151a', autoHideMenuBar: true, title: 'Ayo Menghitung' });
  win.removeMenu();
  win.loadFile('index.html');
});
app.on('window-all-closed', () => app.quit());
