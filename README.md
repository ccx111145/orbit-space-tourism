# Orbit - 豪华太空旅游预订平台

> 超越地球，触及星辰。Orbit 是一个极致奢华的太空旅游预订平台。

## 🚀 快速开始

### 环境要求
- Node.js >= 18.0.0 (依赖内置 `fetch`)
- npm >= 9.0.0

### 安装

仓库分为四个 npm 包：根目录（编排脚本）、`client/`、`server/`、`tests/`。
每个都需要安装依赖，根目录提供了一键脚本：

```bash
git clone <repo-url>
cd orbit-space-tourism

# 一次性安装全部四个包的依赖
npm run install:all
```

或手动分别安装：

```bash
npm install                      # 根目录：concurrently
npm install --prefix server      # 后端
npm install --prefix client      # 前端
npm install --prefix tests       # 测试
```

### 配置

复制 `.env.example` 为仓库**根目录**的 `.env`：

```bash
cp .env.example .env
```

后端通过 `server/app.js` 以相对路径加载根目录的 `.env`，因此无论从仓库根目录
还是 `server/` 启动都能读到。

| 变量 | 说明 | 默认值 |
|------|------|--------|
| `PORT` | 后端端口 | `3001` |
| `NODE_ENV` | `development` / `production` / `test` | `development` |
| `BOOKINGS_FILE` | 预订数据存储路径 | `server/data/bookings.json` |
| `TRUST_PROXY` | 反向代理信任设置（express `trust proxy` 语法） | 未设置 |
| `SMTP_HOST` | 邮件服务器地址 | `smtp.qq.com` |
| `SMTP_PORT` | 邮件服务器端口 | `587` |
| `SMTP_USER` | 发件邮箱 | - |
| `SMTP_PASS` | 邮箱授权码 | - |
| `FROM_EMAIL` | 发件人地址 | 同 `SMTP_USER` |
| `MINIMAX_API_KEY` | AI 领航员所用的 MiniMax 密钥 | - |

未配置 `SMTP_USER` / `SMTP_PASS` 时会**跳过发信**并打印一条警告，预订接口本身
仍可正常使用。未配置 `MINIMAX_API_KEY` 时 `/api/ai/chat` 会返回错误，前端 AI
领航员会自动回退到内置的本地应答。

### 运行

```bash
# 同时启动前后端
npm run dev

# 或分别启动
npm run server    # 后端 http://localhost:3001
npm run client    # 前端 http://localhost:5173
```

访问 http://localhost:5173 （Vite 会把 `/api` 代理到 `:3001`）

### 测试

```bash
npm test          # 根目录，等价于 tests/ 里的 vitest run
```

测试通过 supertest 在进程内直接驱动 Express app，无需先启动服务器。
`vitest.config.js` 会把 `BOOKINGS_FILE` 指向临时文件，因此不会污染
`server/data/bookings.json`；`NODE_ENV=test` 时限流中间件也会自动让行。

### 构建生产版本

```bash
npm run build     # 产物在 client/dist/
```

设置 `NODE_ENV=production` 后，后端会直接托管 `client/dist/` 的静态文件并对
非 API 路径回退到 `index.html`。

## 📁 项目结构

```
orbit-space-tourism/
├── client/                    # React 前端
│   ├── src/
│   │   ├── components/        # React 组件 (30 个)
│   │   ├── assets/            # 经 Vite 处理的图片资源
│   │   ├── App.jsx            # 路由和主布局
│   │   ├── main.jsx           # 入口 (BrowserRouter)
│   │   └── index.css          # Tailwind 入口 + 全局样式
│   ├── public/                # 原样拷贝的静态资源 (manifest, sw.js, 二维码)
│   ├── index.html
│   ├── vite.config.js         # Vite 配置 (代理 /api 到 :3001)
│   └── tailwind.config.js
│
├── server/                    # Express 后端
│   ├── app.js                 # 组装并导出 Express app (供测试复用)
│   ├── index.js               # 仅负责 listen
│   ├── routes/
│   │   ├── bookings.js        # 预订 API + 邮件通知
│   │   ├── experiences.js     # 体验套餐 API
│   │   ├── iss.js             # ISS 追踪 API (带服务端缓存)
│   │   ├── nasa.js            # NASA APOD API (带 1 小时缓存)
│   │   └── ai.js              # AI 助手 API (转发 MiniMax)
│   ├── middleware/rateLimit.js
│   └── data/
│       ├── bookings.json      # 预订数据存储
│       └── wechat-qr.png      # 微信收款码
│
├── tests/                     # Vitest + supertest 接口测试
├── .env.example
└── package.json               # 根目录编排脚本
```

## 🛠️ 技术栈

| 层级 | 技术 |
|------|------|
| 前端框架 | React 18 + Vite 5 |
| 路由 | React Router 6 |
| 样式 | Tailwind CSS 3 |
| 动画 | Framer Motion 10 |
| 3D 地球 | Three.js (`InteractiveGlobe`，含 OrbitControls) |
| 后端 | Node.js + Express 4 |
| 数据存储 | JSON 文件 |
| 邮件 | Nodemailer |
| API 文档 | swagger-jsdoc + swagger-ui-express |
| 测试 | Vitest + supertest |

## 🖥️ 前端路由

| 路径 | 说明 |
|------|------|
| `/` | 首页（全部展示区块） |
| `/experience/:id` | 体验详情页 |
| `/admin` | 预订管理面板 |
| `*` | 404 页面 |

## 📡 API 接口

### 基础URL
```
http://localhost:3001/api
```

交互式文档：http://localhost:3001/api-docs （OpenAPI JSON：`/api-docs.json`）

### 接口列表

| 方法 | 路径 | 说明 |
|------|------|------|
| `GET` | `/api/health` | 健康检查 |
| `GET` | `/api/experiences` | 获取体验套餐列表 |
| `GET` | `/api/bookings` | 获取所有预订 (管理) |
| `POST` | `/api/bookings` | 创建新预订 |
| `PATCH` | `/api/bookings/:id/status` | 更新预订状态 |
| `GET` | `/api/iss/position` | 获取ISS当前位置 |
| `GET` | `/api/nasa/apod` | 获取NASA每日天文图片 |
| `POST` | `/api/ai/chat` | AI 领航员对话 |
| `GET` | `/api/ai/sessions/:sessionId` | 会话历史（占位实现） |

未匹配的 `/api/*` 路径统一返回 JSON 格式的 404。

### 限流

| 范围 | 限制 |
|------|------|
| 全部 `/api` | 200 次 / 15 分钟 |
| `POST /api/bookings` | 10 次 / 分钟 |
| `POST /api/ai/chat` | 5 次 / 分钟 |

`NODE_ENV=test` 时全部限流让行。

### 预订数据模型

```json
{
  "id": "uuid-v4",
  "experienceId": "suborbital | orbital | deepspace",
  "guestName": "张三",
  "email": "zhangsan@example.com",
  "phone": "13800138000",
  "guests": 1,
  "date": "2026-06-01",
  "status": "pending | confirmed | cancelled",
  "createdAt": "ISO-8601时间"
}
```

`POST /api/bookings` 会校验必填字段、邮箱格式、`experienceId` 取值、
`guests` 为正整数以及 `date` 可解析，任一不通过返回 `400`。
`PATCH .../status` 只接受上述三种状态值。

### 套餐定价

| id | 名称 | 价格 (人民币) | 时长 |
|----|------|--------------|------|
| `suborbital` | 亚轨道探险 | 150,000 | 2小时 |
| `orbital` | 轨道漫步 | 580,000 | 7天 |
| `deepspace` | 深空探索 | 2,500,000 | 30天 |

定金为总价的 30%，在预订确认邮件中以微信收款码形式展示。

## 🎯 功能列表

- [x] 首页 Hero + 视差背景
- [x] Three.js 交互式 3D 地球（发射场标记）
- [x] 三种太空体验套餐展示与对比
- [x] 在线预订表单 + 邮件确认
- [x] 微信收款码支付流程 + 登机牌
- [x] 会员等级系统
- [x] 选座流程 (SeatSelection)
- [x] ISS 实时追踪（Canvas 绘制，数据来自 open-notify.org）
- [x] NASA 每日天文图片（NASA APOD 接口）
- [x] 太空天气预报 — ⚠️ **模拟数据**，前端用 `Math.random()` 生成，未接入真实数据源
- [~] 多语言切换 (中/英) — 见下方「已知限制」，英文覆盖并不完整
- [x] AI 导航助手（调用 `/api/ai/chat` 转发 MiniMax，未配置密钥时回退到内置应答）
- [x] 太空知识问答游戏
- [x] 沉浸式背景音乐
- [x] 预订管理面板 (`/admin`)

## 🔧 部署

### PM2 部署后端

```bash
cd server
npm install -g pm2
NODE_ENV=production pm2 start index.js --name orbit-server
pm2 save
pm2 startup
```

### Nginx 反向代理

```nginx
server {
    listen 80;
    server_name your-domain.com;

    # 前端静态文件
    location / {
        root /path/to/orbit-space-tourism/client/dist;
        try_files $uri $uri/ /index.html;
    }

    # API代理
    location /api {
        proxy_pass http://localhost:3001;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    }
}
```

部署在 nginx 之后时请设置 `TRUST_PROXY=1`，否则 express-rate-limit 会把所有
请求都算到代理的 IP 上，导致限流对全体用户共享同一个额度。

生产环境请同时修改 `server/app.js` 中 CORS 的 `origin` 白名单
（当前硬编码为 `https://your-domain.com`）。

## 📝 开发笔记

### 已知限制

- **`/api/bookings` 没有任何鉴权**：任何人都能读取全部预订及其中的姓名、
  邮箱、电话，也能修改预订状态。`/admin` 面板同样没有登录保护。上线前必须
  在这些接口前加上鉴权。
- **JSON 文件存储没有并发控制**：预订写入是「读取整个文件 → 追加 → 覆盖写回」，
  并发请求可能丢失数据。数据量增长后建议换成真正的数据库。
- **多语言切换只覆盖了部分区块**：`weather`、`nasa`、`quiz`、`membership`、
  `stories`、`progress`、`compare` 这几个命名空间在翻译表里并不存在，且这些
  组件除标题外的正文本来就是硬编码中文，从未走过翻译查找。切换到英文后这些
  区块仍会显示中文。补齐命名空间只是第一步，正文也需要一并接入。
- **太空天气为模拟数据**：`SpaceWeather.jsx` 用 `Math.random()` 生成 Kp 指数、
  太阳风速度等数值，仅作展示。接入真实数据可使用 NOAA SWPC
  (`services.swpc.noaa.gov`)。
- 微信收款码 (`server/data/wechat-qr.png`) 为占位图片，需替换为实际收款码。
- ISS / NASA 接口依赖第三方服务，不可用时分别回退到默认坐标和 `503`。
- 前端为单文件打包，产物约 1 MB（gzip 约 280 KB），尚未做代码分割。
- 测试只覆盖后端接口，前端组件没有测试；后端为 CommonJS 而测试为 ESM，
  v8 覆盖率无法穿透 `require` 链，因此没有提供 coverage 脚本。

### 性能说明

- ISS 追踪每 10 秒轮询一次，标签页隐藏时自动暂停，以免耗尽 `/api` 的共享限流额度。
- NASA APOD 在服务端缓存 1 小时，ISS 位置在服务端每 4 秒刷新一次。
- 预订数据建议定期备份。

## 📄 许可证

MIT License © 2026 ORBIT Space Tourism
