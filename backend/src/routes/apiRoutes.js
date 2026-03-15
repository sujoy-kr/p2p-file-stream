const express = require('express');
const multer = require('multer');
const { TEMP_UPLOADS_DIR } = require('../config/constants');
const p2pController = require('../controllers/p2pController');

const router = express.Router();
const upload = multer({ dest: TEMP_UPLOADS_DIR });

// External Node Server -> Local Server
router.post('/p2p/handshake', express.json(), p2pController.handleHandshake);
router.post('/p2p/receive', upload.single('file'), p2pController.handleReceiveFile);

module.exports = router;
