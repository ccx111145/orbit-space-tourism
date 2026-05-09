# Orbit - 豪华太空旅游预订平台

> 超越地球，触及星辰。Orbit 是一个极致奢华的太空旅游预订平台。

## 🚀 快速开始

### 环境要求
- Node.js >= 18.0.0
- npm >= 9.0.0

### 安装

```bash
# 克隆项目
cd G:\新系统\orbit

# 安装后端依赖
cd server && npm install

# 安装前端依赖
cd ../client && npm install
```

### 配置

复制 `.env.example` 为 `.env` 并填写配置：

```bash
# 后端配置
cp server/.env.example server/.env
```

配置项说明：
| 变量 | 说明 | 默认值 |
|------|------|--------|
| `SMTP_HOST` | 邮件服务器地址 | smtp.qq.com |
| `SMTP_PORT` | 邮件服务器端口 | 587 |
| `SMTP_USER` | 发件邮箱 | - |
| `SMTP_PASS` | 邮箱授权码 | - |
| `FROM_EMAIL` | 发件人地址 | - |
| `PORT` | 后端端口 | 3001 |

### 运行

```bash
# 终端1：启动后端 (http://localhost:3001)
cd server && npm start

# 终端2：启动前端开发服务器 (http://localhost:5173)
cd client && npm run dev
```

访问 http://localhost:5173

### 构建生产版本

```bash
cd client && npm run build
# 构建产物在 client/dist/
```

## 📁 项目结构

```
orbit/
├── client/                    # React前端
│   ├── src/
│   │   ├── components/        # React组件 (30+个)
│   │   ├── pages/             # 页面级组件 (待建设)
│   │   ├── App.jsx            # 路由和主布局
│   │   └── main.jsx           # 入口
│   ├── public/                # 静态资源
│   ├── dist/                  # 生产构建产物
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js         # Vite配置 (代理API到:3001)
│   └── tailwind.config.js     # Tailwind配置
│
├── server/                    # Express后端
│   ├── index.js               # 服务器入口
│   ├── routes/
│   │   ├── bookings.js        # 预订API
│   │   ├── experiences.js     # 体验套餐API
│   │   ├── iss.js             # ISS追踪API
│   │   └── nasa.js            # NASA APOD API
│   ├── data/
│   │   ├── bookings.json      # 预订数据存储
│   │   └── wechat-qr.png      # 微信收款码
│   └── package.json
│
├── package.json               # 根目录workspace配置
├── SPEC.md                    # 系统规格文档
└── README.md                  # 本文件
```

## 🛠️ 技术栈

| 层级 | 技术 |
|------|------|
| 前端框架 | React 18 + Vite |
| 样式 | Tailwind CSS |
| 动画 | Framer Motion |
| 3D地球 | Three.js + Cesium |
| 后端 | Node.js + Express |
| 数据库 | JSON文件存储 |
| 邮件 | Nodemailer (QQ SMTP) |

## 📡 API 接口

### 基础URL
```
http://localhost:3001/api
```

### 接口列表

| 方法 | 路径 | 说明 |
|------|------|------|
| `GET` | `/experiences` | 获取体验套餐列表 |
| `GET` | `/bookings` | 获取所有预订 (管理) |
| `POST` | `/bookings` | 创建新预订 |
| `PATCH` | `/bookings/:id/status` | 更新预订状态 |
| `GET` | `/iss` | 获取ISS当前位置 |
| `GET` | `/nasa/apod` | 获取NASA每日天文图片 |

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

## 🎯 功能列表

- [x] 首页Hero + 3D地球动画 (Cesium)
- [x] 三种太空体验套餐展示
- [x] 在线预订表单 + 邮件确认
- [x] 微信收款码支付
- [x] 会员等级系统
- [x] 订座流程 (BoardingPass / SeatSelection)
- [x] ISS实时追踪
- [x] NASA每日天文图片
- [x] 太空天气预报
- [x] 多语言切换 (中/英)
- [x] AI导航助手
- [x] 太空知识问答游戏
- [x] 沉浸式背景音乐

## 🔧 部署

### PM2 部署后端

```bash
cd server
npm install -g pm2
pm2 start index.js --name orbit-server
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
        root /path/to/orbit/client/dist;
        try_files $uri $uri/ /index.html;
    }

    # API代理
    location /api {
        proxy_pass http://localhost:3001;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
    }
}
```

### Docker (可选)

```dockerfile
# server/Dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
EXPOSE 3001
CMD ["node", "index.js"]
```

## 📝 开发笔记

### 已知问题
- Cesium 需要配置 `CESIUM_BASE_URL` 才能正确加载离子资源
- 微信收款码为静态图片，需手动替换为实际收款码

### 性能优化
- 大图片使用懒加载
- Cesium 地球组件使用 `React.lazy` 延迟加载
- 预订数据建议定期备份

## 📄 许可证

MIT License © 2026 ORBIT Space Tourism