
require('dotenv').config();
const http = require('http');
const fs = require('fs');
const path = require('path');
const mime = require('mime-types');

const ROOT = __dirname;
const PUBLIC_PATH = path.join(ROOT, 'public');

const server = http.createServer((req, res) => {
  let filePath = path.join(PUBLIC_PATH, req.url === '/' ? 'index.html' : req.url);

  
  if (!filePath.startsWith(PUBLIC_PATH)) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    return res.end('not allowed');
  }

  fs.stat(filePath, (err, stat) => {
    if (err || !stat.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      return res.end('path was not found');
    }

    const mimeType = mime.lookup(filePath) || 'application/octet-stream';
    res.writeHead(200, { 'Content-Type': mimeType });

    const readStream = fs.createReadStream(filePath);
    readStream.pipe(res);
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () =>
  console.log(`Server running at http://localhost:${PORT}`)
);
