# Node.js 后端示例 · 原生路由

使用 Node.js 内置的 `http`、`URL` 和 `fs` 演示路由匹配、JSON 请求和静态文件托管。

## 本地运行

使用 Node.js 22 或以上版本。

```bash
npm start
```

打开 `http://localhost:3000`，可直接在页面发起 API 请求。要指定其他端口，请设置 `PORT` 环境变量。

## API

| 方法 | 路径 | 说明 |
| --- | --- | --- |
| GET | `/` | 静态演示页 |
| GET | `/style.css` | 演示页样式表 |
| GET | `/api/health` | 健康检查 |
| GET | `/api/users/:id` | 按 ID 获取用户信息 |
| POST | `/api/echo` | 回显请求内容 |

## ESA Pages 构建

`esa.jsonc` 将安装命令留空。应用从 `server.js` 启动，并提供 `public/` 下的演示页和样式表。

## License

MIT
