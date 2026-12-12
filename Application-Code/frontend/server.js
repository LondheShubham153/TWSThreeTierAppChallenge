const http = require('http');
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, 'build');
const index = path.join(root, 'index.html');
const types = {
  '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css',
  '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon', '.txt': 'text/plain'
};

function send(res, file) {
  fs.readFile(file, (err, data) => {
    if (err) {
      if (file !== index) return send(res, index);
      res.writeHead(404);
      return res.end('Not found');
    }
    res.writeHead(200, { 'Content-Type': types[path.extname(file)] || 'application/octet-stream' });
    res.end(data);
  });
}

http.createServer((req, res) => {
  try {
    const url = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    send(res, path.join(root, path.normalize(url)));
  } catch {
    res.writeHead(400);
    res.end('Bad request');
  }
}).listen(3000);
