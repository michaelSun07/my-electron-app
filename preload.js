
//该脚本通过 versions 这一全局变量，将 Electron 的 process.versions 对象暴露给渲染器。
const { contextBridge, ipcRenderer } = require('electron')

contextBridge.exposeInMainWorld('versions', {
    node: () => process.versions.node,
    chrome: () => process.versions.chrome,
    electron: () => process.versions.electron,
    // 在预处理脚本中设置 invoke 调用
    ping: () => ipcRenderer.invoke('ping123'),
    // 除函数之外，我们也可以暴露变量
})