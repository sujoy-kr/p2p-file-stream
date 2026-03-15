const { publishService, findPeers } = require('../services/bonjourService');
const { PORT } = require('../config/constants');
const { pendingRequests } = require('../controllers/p2pController');

const handleSocketConnection = (io) => {
    io.on('connection', (socket) => {
        console.log(`UI Connected: ${socket.id}`);

        socket.on('start_receiver', (deviceName) => {
            publishService(deviceName, PORT);
            console.log(`Receiver active as ${deviceName} on port ${PORT}`);
        });

        socket.on('start_sender', () => {
            findPeers((peer) => {
                socket.emit('peer_found', peer);
            });
        });

        socket.on('transfer_response', ({ fileId, accepted }) => {
            if (pendingRequests[fileId]) {
                pendingRequests[fileId].res.json({ accepted });
                delete pendingRequests[fileId];
            }
        });

        socket.on('disconnect', () => {
            console.log(`UI Disconnected: ${socket.id}`);
        });
    });
};

module.exports = handleSocketConnection;
