# Serial Terminal

A cross-platform desktop serial terminal application built with Electron. Communicate with serial devices like Arduino boards, microcontrollers, and other serial port devices through a clean graphical interface.

## Features

- **Port Selection** - Dynamic discovery and selection of available serial ports with device information
- **Configurable Baud Rate** - Support for common baud rates (9600, 115200)
- **Real-time Communication** - Bidirectional serial data streaming using Web Serial API
- **Dark Theme Interface** - Terminal-style dark UI with syntax highlighting for connection status
- **Cross-Platform** - Works on Windows, macOS, and Linux

## Prerequisites

- [Node.js](https://nodejs.org/) (v16 or higher recommended)
- npm (included with Node.js)
- A serial device connected to your computer

## Installation

```bash
# Clone or download this repository
cd terminal-app-js

# Install dependencies
npm install
```

## Usage

```bash
npm start
```

### Workflow

1. Launch the application
2. Click **Select Port** to view available serial devices
3. Choose your device from the modal dialog
4. Select the appropriate baud rate from the dropdown
5. Click **Connect** to establish the connection
6. Type commands in the input field and press **Enter** or click **Send**
7. View device responses in the terminal display
8. Click **Disconnect** when finished
9. Use **Clear** to reset the terminal output

## Project Structure

```
terminal-app-js/
├── main.js        # Electron main process - window creation & IPC handling
├── index.html     # UI, styling, and renderer process logic
├── package.json   # Project configuration and dependencies
└── README.md
```

## Technical Details

- **Framework**: Electron v28
- **Serial Communication**: Web Serial API with TextEncoder/TextDecoder streams
- **IPC**: Electron's inter-process communication for port permission handling

## License

ISC
