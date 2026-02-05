const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');

let mainWindow;
let serialPortCallback = null; // Variable to store the decision function

function createWindow() {
    mainWindow = new BrowserWindow({
        width: 950,
        height: 600,
        title: "Serial Terminal",
        backgroundColor: '#242424',
        webPreferences: {
            nodeIntegration: true,    // Allow using require() in HTML
            contextIsolation: false   // Simplify communication for this example
        }
    });

    mainWindow.loadFile('index.html');

    // --- PERMISSION HANDLING ---
    
    // 1. Grant permission to use serial ports
    mainWindow.webContents.session.setPermissionCheckHandler((webContents, permission) => {
        return permission === 'serial';
    });

    // 2. Grant permission to specific devices
    mainWindow.webContents.session.setDevicePermissionHandler((details) => {
        return details.deviceType === 'serial';
    });

    // 3. Handle the "Select Port" request from the UI
    mainWindow.webContents.session.on('select-serial-port', (event, portList, webContents, callback) => {
        event.preventDefault(); // Stop default browser behavior
        
        // Save the callback so we can call it LATER after user clicks a button
        serialPortCallback = callback;

        // Send the list of found ports to the HTML window
        mainWindow.webContents.send('show-port-list', portList);
    });
}

// --- RECEIVE SELECTION FROM UI ---
ipcMain.on('port-selected', (event, portId) => {
    if (serialPortCallback) {
        serialPortCallback(portId); // Tell Electron which port to connect to
        serialPortCallback = null;  // Reset
    }
});

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') app.quit();
});