// Elysia + Web fetch handler 风格（node adapter）
// 默认 Elysia 是给 bun 用的；@elysiajs/node 让它在 Node 上跑（提供 listen 适配）
const { Elysia } = require('elysia');
const { node } = require('@elysiajs/node');
const path = require('path');
const fs = require('fs');

function serveStatic(filePath, contentType) {
  return () => {
    try {
      const data = fs.readFileSync(filePath);
      return new Response(data, { headers: { 'content-type': contentType } });
    } catch {
      return new Response('Not Found', { status: 404 });
    }
  };
}

const app = new Elysia({ adapter: node() })
  .get('/', serveStatic(path.join(__dirname, 'public', 'index.html'), 'text/html; charset=utf-8'))
  .get('/style.css', serveStatic(path.join(__dirname, 'public', 'style.css'), 'text/css; charset=utf-8'))
  // derive — Elysia 特色：类型安全地注入请求级上下文
  .derive(() => ({ requestTime: new Date().toISOString() }))
  .get('/api/health', ({ requestTime }) => ({ ok: true, framework: 'elysia', service: '类型安全表单', message: '服务运行中', requestTime }))
  .get('/api/users/:id', ({ params }) => ({ user: params.id, source: 'elysia', name: `用户#${params.id}` }))
  .post('/api/echo', ({ body }) => ({ received: body, echoed: true, timestamp: new Date().toISOString() }));

// 本地独立运行：node app.js
if (require.main === module) {
  const port = process.env.PORT || 3000;
  app.listen(port);
  console.log(`listening on port ${port}`);
}

// app.fetch: (Request) => Response
module.exports = { fetch: app.fetch };
