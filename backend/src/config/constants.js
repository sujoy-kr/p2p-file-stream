const os = require('os');
const path = require('path');
const fs = require('fs');

const PORT = process.env.PORT || 3000;
const DOWNLOADS_DIR = path.join(os.homedir(), 'Downloads');
const TEMP_UPLOADS_DIR = path.join(__dirname, '../../uploads');

if (!fs.existsSync(TEMP_UPLOADS_DIR)) {
    fs.mkdirSync(TEMP_UPLOADS_DIR, { recursive: true });
}
if (!fs.existsSync(DOWNLOADS_DIR)) {
    fs.mkdirSync(DOWNLOADS_DIR, { recursive: true });
}

module.exports = {
    PORT,
    DOWNLOADS_DIR,
    TEMP_UPLOADS_DIR
};
