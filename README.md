# AirShare: Retro Local P2P File Transfer

AirShare is a blazing fast, zero-configuration local network file-sharing tool. Unlike cloud apps, it uses local mDNS (Bonjour) to instantly discover devices on your WiFi and transfers files directly via high-speed P2P Node.js streaming.

Your data never leaves your local network, and files are automatically saved straight to your system's native `Downloads` folder. Oh, and it's wrapped in a gorgeous, subdued retro terminal aesthetic.

## Screenshots

![Screenshot 1](./docs/app-screenshot-0.png)
![Screenshot 1](./docs/app-screenshot-1.png)
![Screenshot 2](./docs/app-screenshot-2.png)
![Screenshot 3](./docs/app-screenshot-3.png)

## Key Features
- **Zero Configuration**: Simply connect to the same WiFi network. mDNS automatically discovers available receivers.
- **Direct P2P Streaming**: Files are sent directly via `Axios` streams to the destination node over the local network. No intermediate backend storage or duplication!
- **Real-Time Progress**: View live percentage progress bars for large file transfers.
- **Auto-Download**: Seamlessly auto-saves payloads straight to the user's `~/Downloads` directory.

## Tech Stack
- **Frontend**: React, Vite, Socket.io-client, Axios
- **Backend**: Node.js, Express, Socket.io, Bonjour-Service, Multer

## 🚀 How to Run Locally

You will need to run both the React frontend and the Node backend concurrently.

### 1. Start the Backend
The backend handles the ZeroConf mDNS discovery and receives the file streams.
```bash
cd backend
npm install
node server.js
```
*The backend runs on port `3000` by default.*

### 2. Start the Frontend
The frontend is the React UI interface.
```bash
cd frontend
npm install
npm run dev
```

### 3. Usage
- Open the React app in your browser locally.
- Click **"Receive File"** to make your node discoverable on the network.
- On another machine (or another tab running a backend on a different port), click **"Send File"** to discover the first machine and initiate a transfer. 
