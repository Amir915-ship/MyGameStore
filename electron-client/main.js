const { app, BrowserWindow, ipcMain, dialog } = require('electron')
const path = require('path')
const fs = require('fs')
const axios = require('axios')

function createWindow() {
  const win = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js')
    }
  })

  const devUrl = process.env.ELECTRON_DEV_URL || 'http://localhost:3000'
  win.loadURL(devUrl)
}

app.whenReady().then(createWindow)

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit()
})

// Simple download handler (called from renderer via IPC)
ipcMain.handle('download-file', async (event, downloadUrl, filename) => {
  try {
    const downloadsPath = app.getPath('downloads')
    const filePath = path.join(downloadsPath, filename || 'download.bin')

    const writer = fs.createWriteStream(filePath)
    const response = await axios({
      method: 'get',
      url: downloadUrl,
      responseType: 'stream'
    })

    const total = response.headers['content-length'] ? parseInt(response.headers['content-length'], 10) : null
    let received = 0

    response.data.on('data', (chunk) => {
      received += chunk.length
      const percent = total ? Math.round((received / total) * 100) : null
      // Optionally: send progress to renderer via event.sender.send
    })

    response.data.pipe(writer)

    return await new Promise((resolve, reject) => {
      writer.on('finish', () => resolve({ ok: true, path: filePath }))
      writer.on('error', (err) => reject({ ok: false, error: err.message }))
    })
  } catch (err) {
    return { ok: false, error: err.message }
  }
})
