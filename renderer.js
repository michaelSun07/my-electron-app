const information = document.getElementById('info')
information.innerText = `本应用正在使用 Chrome (v${versions.chrome()}), Node.js (v${window.versions.node()}+1), 和 Electron (v${versions.electron()})`

console.log(versions, 'versions');
console.log(window.versions, 'window');


// 发送器与接收器设置完成之后，现在你可以将信息通过刚刚定义的 'ping' 通道从渲染器发送至主进程当中。
// 发送器是一个简单的函数，它接收一个参数，这个参数就是需要发送的信息。
// 接收器则是一个 Promise，它会在主进程响应之后返回一个 Promise，这个 Promise 的结果就是主进程返回的信息。
const func = async () => {
    // preload ping: () => ipcRenderer.invoke('ping123'),
    // mainjs ipcMain.handle('ping123', () => 'pangg')
    const response = await window.versions.ping()
    console.log(response, 'resp') // 打印 'pong'
    // information.innerText = response
}

func()