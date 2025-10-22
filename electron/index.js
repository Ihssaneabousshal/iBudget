const { app, BrowserWindow } = require('electron')
const path = require('node:path')

const p = path.join(__dirname,'build' ,'index.html')
console.log('path is', p)
const createWindow = () => {
  const win = new BrowserWindow({
    width: 800,
    height: 600,
    autoHideMenuBar: true,
    webPreferences: {
        devTools: false,
      },
  })

  win.loadURL(
    true
      ? 'http://localhost:3001' // Dev: React dev server
      : `file://${path.join(__dirname, '../build/index.html')}` // Production: built files
  );
}

app.whenReady().then(() => {
  createWindow()
})