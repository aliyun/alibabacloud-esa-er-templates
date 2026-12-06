// Hono + Web fetch 风格
// app.fetch 是 (request) => Response —— start.mjs 走 Web adapter 分支
const { Hono } = require('hono');
const path = require('path');
const fs = require('fs');

function serveStatic(filePath, contentType) {
  return (context) => {
    try {
      const data = fs.readFileSync(filePath);
      return new Response(data, { headers: { 'content-type': contentType } });
    } catch {
      return context.notFound();
    }
  };
}

const app = new Hono();

// 中间件链 — Hono 特色：c.set / c.get 跨中间件传值
app.use('*', async (c, next) => {
  c.set('requestTime', new Date().toISOString());
  await next();
});

app.get('/api/health', (c) => c.json({ ok: true, framework: 'hono', service: '问候卡', message: '服务运行中' }));
app.get('/api/users/:id', (c) => c.json({ user: c.req.param('id'), source: 'hono', name: `用户#${c.req.param('id')}`, greeting: '你好！' }));
app.post('/api/echo', async (c) => {
  const body = await c.req.json();
  return c.json({ received: body, echoed: true, timestamp: new Date().toISOString() });
});

app.get('/', serveStatic(path.join(__dirname, 'public', 'index.html'), 'text/html; charset=utf-8'));
app.get('/style.css', serveStatic(path.join(__dirname, 'public', 'style.css'), 'text/css; charset=utf-8'));

// 本地独立运行：node app.js
if (require.main === module) {
  const { serve } = require('@hono/node-server');
  const port = process.env.PORT || 3000;
  serve({ fetch: app.fetch, port }, (info) => console.log(`listening on port ${info.port}`));
}

module.exports = app;
