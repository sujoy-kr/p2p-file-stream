const fs = require('fs');
const path = require('path');
const { DOWNLOADS_DIR } = require('../config/constants');

const pendingRequests = {};

// Inject io instance
let ioInstance;
const setIo = (io) => { ioInstance = io; };

const handleHandshake = (req, res) => {
    const fileId = Date.now().toString();
    const { filename, size } = req.body;

    pendingRequests[fileId] = { res };

    if (ioInstance) {
        ioInstance.emit('incoming_request', { fileId, filename, size });
    } else {
        res.status(500).json({ error: 'Socket IO not initialized' });
    }
};

const handleReceiveFile = (req, res) => {
    if (!req.file) return res.status(400).json({ error: 'No file uploaded' });

    const targetPath = path.join(DOWNLOADS_DIR, req.file.originalname);

    // Provide unique filename if it exists
    let finalPath = targetPath;
    let counter = 1;
    let ext = path.extname(req.file.originalname);
    let base = path.basename(req.file.originalname, ext);

    while (fs.existsSync(finalPath)) {
        finalPath = path.join(DOWNLOADS_DIR, `${base} (${counter})${ext}`);
        counter++;
    }

    try {
        fs.renameSync(req.file.path, finalPath);
        
        if (ioInstance) {
            ioInstance.emit('transfer_complete', { filename: path.basename(finalPath), path: finalPath });
        }
        res.json({ success: true, path: finalPath });
    } catch (err) {
        console.error('Error saving file:', err);
        res.status(500).json({ error: 'Failed to save file' });
    }
};

module.exports = {
    handleHandshake,
    handleReceiveFile,
    pendingRequests,
    setIo
};
