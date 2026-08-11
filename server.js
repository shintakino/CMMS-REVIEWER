const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');

// Dynamic loader for TS serverless handlers using tsx if running locally
let tsNodeRegistered = false;
function registerTypeScript() {
  if (!tsNodeRegistered) {
    try {
      require('tsx/cjs');
      tsNodeRegistered = true;
      console.log('⚡ TypeScript runtime loaded for local serverless execution.');
    } catch (e) {
      console.warn('⚠️ tsx not found. Local typescript api support may fallback to JS.', e);
    }
  }
}

const PORT = process.env.PORT || 3000;

const MIME_TYPES = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'application/javascript',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.pdf': 'application/pdf',
  '.ico': 'image/x-icon'
};

const server = http.createServer(async (req, res) => {
  const parsedUrl = url.parse(req.url, true);
  let pathname = parsedUrl.pathname;

  // Logger
  console.log(`[${req.method}] ${pathname}`);

  // Route API routes
  if (pathname.startsWith('/api/')) {
    registerTypeScript();
    const endpoint = pathname.replace('/api/', '').split('?')[0];
    const tsHandlerPath = path.join(__dirname, 'api', `${endpoint}.ts`);
    const jsHandlerPath = path.join(__dirname, 'api', `${endpoint}.js`);
    
    let handlerFile = null;
    if (fs.existsSync(tsHandlerPath)) {
      handlerFile = tsHandlerPath;
    } else if (fs.existsSync(jsHandlerPath)) {
      handlerFile = jsHandlerPath;
    }

    if (handlerFile) {
      try {
        // Clear require cache for fast dev iteration
        delete require.cache[require.resolve(handlerFile)];
        const handler = require(handlerFile).default;
        
        // Mock Vercel response helper for end
        const originalEnd = res.end;
        res.status = (code) => {
          res.statusCode = code;
          return res;
        };
        res.json = (data) => {
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify(data));
        };

        // Inject query parameters in req.query like Vercel
        req.query = parsedUrl.query;

        await handler(req, res);
        return;
      } catch (err) {
        console.error(`API Error on ${endpoint}:`, err);
        res.statusCode = 500;
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify({ success: false, error: err.message }));
        return;
      }
    } else {
      res.statusCode = 404;
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify({ success: false, error: `API route /api/${endpoint} not found.` }));
      return;
    }
  }

  // Serve static files
  if (pathname === '/') {
    pathname = '/index.html';
  }

  const filePath = path.join(__dirname, pathname);
  const ext = path.extname(filePath);

  if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';
    res.writeHead(200, { 'Content-Type': contentType });
    fs.createReadStream(filePath).pipe(res);
  } else {
    // Return to index.html for client side routing if no extension
    if (!ext) {
      const indexPath = path.join(__dirname, 'index.html');
      res.writeHead(200, { 'Content-Type': 'text/html' });
      fs.createReadStream(indexPath).pipe(res);
    } else {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      res.end('404 Not Found');
    }
  }
});

server.listen(PORT, () => {
  console.log(`=======================================================`);
  console.log(`🎓 CMMS-R Exam Portal running at: http://localhost:${PORT}`);
  console.log(`🟢 PostgreSQL SSL PERSISTENCE MODE ENABLED`);
  console.log(`=======================================================`);
});
