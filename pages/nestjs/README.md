# NestJS 后端示例 · 资源管理

使用 NestJS 10、TypeScript 和 ValidationPipe 演示控制器、DTO 校验和静态演示页。

## 本地运行

使用 Node.js 22 或以上版本。

```bash
npm ci
npm run build
npm run start:prod
```

打开 `http://localhost:3000`，可直接在页面发起 API 请求。要指定其他端口，请设置 `PORT` 环境变量。

## API

| 方法 | 路径 | 说明 |
| --- | --- | --- |
| GET | `/` | 静态演示页 |
| GET | `/api/health` | 健康检查 |
| GET | `/api/users/:id` | 获取用户信息 |
| POST | `/api/echo` | 回显 JSON，返回 201 |
| GET | `/api/items` | 资源列表 |
| POST | `/api/items` | 提交 `{"name":"Task 1","price":99}`。创建成功返回 201，缺少整数价格返回 400 |

## ESA Pages 构建

`esa.jsonc` 执行 `npm ci` 和 `npm run build`，从 `src/` 编译出 `dist/main.js`。应用使用 `@nestjs/serve-static` 从 `public/` 提供演示页。

## License

MIT
