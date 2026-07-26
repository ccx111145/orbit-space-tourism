const rateLimit = require('express-rate-limit');

// A test suite issues far more requests than a real client would, so every
// limiter stands down under NODE_ENV=test.
const skipInTest = () => process.env.NODE_ENV === 'test';

// General API rate limit
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 200, // limit each IP to 200 requests per windowMs
  message: { error: '请求过于频繁，请稍后再试' },
  standardHeaders: true,
  legacyHeaders: false,
  skip: skipInTest,
});

// Strict limit for booking creation
const bookingLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 10, // limit each IP to 10 booking requests per minute
  message: { error: '预订请求过于频繁，请稍后再试' },
  standardHeaders: true,
  legacyHeaders: false,
  skip: skipInTest,
});

// Limit for email sending
const emailLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 5, // limit each IP to 5 email requests per minute
  message: { error: '邮件请求过于频繁，请稍后再试' },
  standardHeaders: true,
  legacyHeaders: false,
  skip: skipInTest,
});

module.exports = { apiLimiter, bookingLimiter, emailLimiter };