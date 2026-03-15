const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');

const { PORT } = require('./src/config/constants');
const apiRoutes = require('./src/routes/apiRoutes');
const handleSocketConnection = require('./src/socket/socketHandler');
const { setIo } = require('./src/controllers/p2pController');

const app = express();
app.use(cors());
app.use(express.json());

// Routes
app.use('/', apiRoutes);

const server = http.createServer(app);

// Socket.IO
const io = new Server(server, { cors: { origin: '*' } });
setIo(io); // Inject IO to p2pController to broadcast events
handleSocketConnection(io);

server.listen(PORT, '0.0.0.0', () => {
    console.log(`Backend running on local port ${PORT}`);
});
