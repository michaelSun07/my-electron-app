const { app, BrowserWindow, ipcMain } = require('electron/main')
const path = require('node:path')

// 在第一行中，我们使用 CommonJS 语法导入了两个 Electron 模块：
// app，这个模块控制着您应用程序的事件生命周期。
// BrowserWindow，这个模块创建和管理 app 的窗口。

// 进程间通信 (IPC)

// createWindow 函数创建了一个 BrowserWindow 实例，并加载了 index.html 文件。
const createWindow = () => {
    // ?将可复用的函数写入实例化窗口
    const win = new BrowserWindow({
        width: 800,
        height: 600,
        // /为了将脚本附在渲染进程上
        webPreferences: {
            preload: path.join(__dirname, 'preload.js')
        }
    })

    win.loadFile('index.html')
    // win.loadURL('https://www.baidu.com')
}

//在应用准备就绪时调用函数
// + app.on('ready', () => {
// - app.whenReady().then(() => {
//   createWindow()
// })
app.whenReady().then(() => {

    // 主进程中设置你的 handle 监听器。 我们在 HTML 文件加载_之前_完成了这些，
    // 所以才能保证在你从渲染器发送 invoke 调用之前处理程序能够准备就绪。
    ipcMain.handle('ping123', () => 'pangg')

    createWindow()

    app.on('activate', () => {
        if (BrowserWindow.getAllWindows().length === 0) {
            createWindow()
        }
    })
})

// /每个页面都在一个单独的进程中运行，我们称这些进程为 渲染器 (renderer)

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') {
        app.quit()
    }
})

