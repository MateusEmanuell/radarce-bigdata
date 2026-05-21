const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 8000;
const DIRECTORY = __dirname; // Serves from the directory where server.js resides

const MIME_TYPES = {
    '.html': 'text/html; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.js': 'application/javascript; charset=utf-8',
    '.csv': 'text/csv; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.gif': 'image/gif',
    '.ico': 'image/x-icon'
};

const server = http.createServer((req, res) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
    
    // Normalize path to prevent directory traversal
    let safeUrl = req.url.split('?')[0];
    if (safeUrl === '/') {
        safeUrl = '/index.html';
    }
    
    // Convert URL path to absolute local file path
    // decodeURIComponent is essential for UTF-8 paths like Trânsito!
    let filePath;
    try {
        filePath = path.join(DIRECTORY, decodeURIComponent(safeUrl));
    } catch (e) {
        console.error(`Error decoding path ${req.url}:`, e);
        res.statusCode = 400;
        res.end('Bad Request');
        return;
    }
    
    // Ensure path is within the directory
    if (!filePath.startsWith(DIRECTORY)) {
        res.statusCode = 403;
        res.end('Forbidden');
        return;
    }
    
    fs.readFile(filePath, (err, data) => {
        if (err) {
            if (err.code === 'ENOENT') {
                res.statusCode = 404;
                res.end('Not Found');
            } else {
                console.error(`Error reading file ${filePath}:`, err);
                res.statusCode = 500;
                res.end('Internal Server Error');
            }
            return;
        }
        
        const ext = path.extname(filePath).toLowerCase();
        const mimeType = MIME_TYPES[ext] || 'application/octet-stream';
        
        res.writeHead(200, { 'Content-Type': mimeType });
        res.end(data);
    });
});

server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}/`);
    console.log(`Serving directory: ${DIRECTORY}`);
});
