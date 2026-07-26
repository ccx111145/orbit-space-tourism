const path = require('path');

// Resolved against this file, not the working directory, so the server picks up
// the repo-root .env whether it is started from the root or from server/.
require('dotenv').config({ path: path.join(__dirname, '../.env') });

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');

// Swagger
const swaggerUi = require('swagger-ui-express');
const swaggerJsdoc = require('swagger-jsdoc');

const bookingsRouter = require('./routes/bookings');
const experiencesRouter = require('./routes/experiences');
const issRouter = require('./routes/iss');
const nasaRouter = require('./routes/nasa');
const aiRouter = require('./routes/ai');
const { apiLimiter } = require('./middleware/rateLimit');

const app = express();

// Behind the documented nginx deploy every request arrives from the proxy, so
// without this the rate limiters key every user into a single bucket.
// TRUST_PROXY accepts express's syntax ('1', 'loopback', a subnet, …).
if (process.env.TRUST_PROXY) {
  const value = process.env.TRUST_PROXY;
  app.set('trust proxy', /^\d+$/.test(value) ? Number(value) : value);
}

// Security middleware
app.use(helmet({
  contentSecurityPolicy: false, // Disable CSP for dev
  crossOriginEmbedderPolicy: false,
}));

// CORS
app.use(cors({
  origin: process.env.NODE_ENV === 'production'
    ? ['https://your-domain.com']
    : ['http://localhost:5173', 'http://localhost:3001'],
  credentials: true
}));

// Body parsing
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rate limiting (the limiters stand down under NODE_ENV=test)
app.use('/api', apiLimiter);

// Swagger options
const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'ORBIT Space Tourism API',
      version: '1.0.0',
      description: '豪华太空旅游预订平台 API 文档',
      contact: {
        name: 'ORBIT Support',
        email: 'orbit@spaceexploration.com'
      }
    },
    servers: [
      { url: 'http://localhost:3001', description: '开发服务器' },
      { url: 'https://api.orbit-space.com', description: '生产服务器' }
    ],
    tags: [
      { name: 'Experiences', description: '体验套餐相关接口' },
      { name: 'Bookings', description: '预订相关接口' },
      { name: 'ISS', description: '国际空间站追踪接口' },
      { name: 'NASA', description: 'NASA天文数据接口' },
      { name: 'AI', description: 'AI助手接口' }
    ]
  },
  apis: [path.join(__dirname, 'routes/*.js')],
};

const swaggerSpec = swaggerJsdoc(swaggerOptions);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.get('/api-docs.json', (req, res) => res.json(swaggerSpec));

// API Routes
app.use('/api/experiences', experiencesRouter);
app.use('/api/bookings', bookingsRouter);
app.use('/api/iss', issRouter);
app.use('/api/nasa', nasaRouter);
app.use('/api/ai', aiRouter);

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    version: '1.0.0'
  });
});

// Unknown API routes should 404 as JSON rather than fall through to the SPA
app.use('/api', (req, res) => {
  res.status(404).json({ error: 'Not found' });
});

// In production, serve client build
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, '../client/dist')));
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../client/dist/index.html'));
  });
}

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Server error:', err);
  res.status(500).json({
    error: '服务器内部错误',
    message: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
});

module.exports = app;
