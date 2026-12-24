const express = require('express');
const path = require('path');

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';
const ROOT_DIR = __dirname;

app.disable('x-powered-by');

app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});

// Serve only public frontend asset directories
app.use('/assets', express.static(path.join(ROOT_DIR, 'assets'), {
  maxAge: '1d',
  fallthrough: false,
}));
app.use('/css', express.static(path.join(ROOT_DIR, 'css'), {
  maxAge: 0,
  fallthrough: false,
}));
app.use('/js', express.static(path.join(ROOT_DIR, 'js'), {
  maxAge: 0,
  fallthrough: false,
}));

// Health endpoint for server checks
app.get('/health', (_req, res) => {
  res.status(200).json({ status: 'ok' });
});

// Serve index.html for root and client routes
app.get(['/', '/index.html'], (_req, res) => {
  res.sendFile(path.join(ROOT_DIR, 'index.html'));
});

// Return 404 for missing static assets instead of HTML fallback
app.use((err, req, res, next) => {
  if (err && err.status === 404) {
    return res.status(404).send('Not Found');
  }
  return next(err);
});

app.get('*', (req, res) => {
  if (path.extname(req.path)) {
    return res.status(404).send('Not Found');
  }
  return res.sendFile(path.join(ROOT_DIR, 'index.html'));
});

app.listen(PORT, HOST, () => {
  console.log(`Demons Must Purify server running at http://${HOST}:${PORT}`);
});
