const express = require('express');
const router = express.Router();
const { v4: uuidv4 } = require('uuid');
const fs = require('fs');
const path = require('path');
const nodemailer = require('nodemailer');
const { bookingLimiter } = require('../middleware/rateLimit');

// Environment variables are loaded once by app.js, which resolves .env relative
// to the server directory rather than the working directory.

// Email configuration from env
const emailConfig = {
  host: process.env.SMTP_HOST || 'smtp.qq.com',
  port: parseInt(process.env.SMTP_PORT) || 587,
  secure: parseInt(process.env.SMTP_PORT) === 465,
  auth: {
    user: process.env.SMTP_USER || '',
    pass: process.env.SMTP_PASS || ''
  }
};

// Email templates
const experienceNames = {
  'suborbital': '亚轨道探险',
  'orbital': '轨道漫步',
  'deepspace': '深空探索'
};

// Without SMTP credentials there is nothing to authenticate with, so skip the
// send instead of opening a doomed connection on every booking.
const emailConfigured = () => Boolean(emailConfig.auth.user && emailConfig.auth.pass);

// Booking fields are attacker-controlled and land inside an HTML email body.
const escapeHtml = (value) =>
  String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const sendBookingEmail = async (booking) => {
  if (!emailConfigured()) {
    console.warn('SMTP not configured — skipping booking email for', booking.email);
    return false;
  }
  try {
    const transporter = nodemailer.createTransport(emailConfig);

    const fromEmail = process.env.FROM_EMAIL || emailConfig.auth.user;

    const depositAmounts = { suborbital: 45000, orbital: 174000, deepspace: 750000 };

    const mailOptions = {
      from: `"ORBIT 太空旅游" <${fromEmail}>`,
      to: booking.email,
      subject: '✓ ORBIT 预订确认 - 您的星际旅程已记录',
      attachments: [{
        filename: 'wechat-qr.png',
        path: path.join(__dirname, '../data/wechat-qr.png'),
        cid: 'wechat-qr@orbit'
      }],
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <style>
            body { font-family: 'Segoe UI', Arial, sans-serif; background: #0a0a0f; color: #fff; margin: 0; padding: 20px; }
            .container { max-width: 600px; margin: 0 auto; background: linear-gradient(135deg, #1a1a2e 0%, #0a0a0f 100%); border-radius: 16px; overflow: hidden; border: 1px solid rgba(212,175,55,0.3); }
            .header { background: linear-gradient(135deg, #d4af37 0%, #f4e4bc 50%, #d4af37 100%); padding: 40px; text-align: center; }
            .header h1 { color: #0a0a0f; margin: 0; font-size: 32px; letter-spacing: 0.2em; }
            .header p { color: #1a1a2e; margin: 10px 0 0; font-size: 14px; }
            .content { padding: 40px; }
            .booking-id { background: rgba(212,175,55,0.1); border: 1px solid rgba(212,175,55,0.3); border-radius: 8px; padding: 20px; margin-bottom: 30px; text-align: center; }
            .booking-id span { color: #d4af37; font-size: 24px; font-weight: bold; letter-spacing: 0.1em; }
            .detail { display: flex; justify-content: space-between; padding: 15px 0; border-bottom: 1px solid rgba(255,255,255,0.1); }
            .detail:last-child { border-bottom: none; }
            .detail-label { color: rgba(255,255,255,0.5); }
            .detail-value { color: #fff; font-weight: 500; text-align: right; }
            .status { display: inline-block; background: rgba(212,175,55,0.2); color: #d4af37; padding: 8px 20px; border-radius: 20px; font-size: 12px; margin-top: 20px; }
            .footer { background: rgba(0,0,0,0.3); padding: 30px; text-align: center; color: rgba(255,255,255,0.4); font-size: 12px; }
            .footer a { color: #d4af37; text-decoration: none; }
            .qr-section { background: linear-gradient(135deg, rgba(7,193,96,0.1) 0%, rgba(7,193,96,0.05) 100%); border: 2px solid rgba(7,193,96,0.3); border-radius: 16px; padding: 24px; margin-top: 24px; text-align: center; }
            .qr-section h3 { color: #07c160; margin: 0 0 8px 0; font-size: 18px; }
            .qr-section .amount { color: #07c160; font-size: 28px; font-weight: bold; margin-bottom: 16px; }
            .qr-section img { width: 180px; height: 180px; border-radius: 12px; border: 4px solid rgba(255,255,255,0.9); }
            .qr-section .note { color: rgba(255,255,255,0.4); font-size: 12px; margin-top: 12px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>ORBIT</h1>
              <p>豪华太空旅游 · 预订确认</p>
            </div>
            <div class="content">
              <p style="color: rgba(255,255,255,0.7);">尊敬的 <strong style="color: #fff;">${escapeHtml(booking.guestName)}</strong>，您的预订已成功记录。</p>

              <div class="booking-id">
                <div style="color: rgba(255,255,255,0.5); font-size: 12px; margin-bottom: 5px;">预订编号</div>
                <span>${booking.id.split('-')[0].toUpperCase()}</span>
              </div>

              <div class="detail">
                <span class="detail-label">体验类型</span>
                <span class="detail-value">${experienceNames[booking.experienceId] || booking.experienceId}</span>
              </div>
              <div class="detail">
                <span class="detail-label">预订日期</span>
                <span class="detail-value">${escapeHtml(booking.date)}</span>
              </div>
              <div class="detail">
                <span class="detail-label">人数</span>
                <span class="detail-value">${escapeHtml(booking.guests)} 人</span>
              </div>
              <div class="detail">
                <span class="detail-label">联系邮箱</span>
                <span class="detail-value">${escapeHtml(booking.email)}</span>
              </div>
              ${booking.phone ? `<div class="detail"><span class="detail-label">联系电话</span><span class="detail-value">${escapeHtml(booking.phone)}</span></div>` : ''}

              <div class="qr-section">
                <h3>💚 微信扫码支付定金</h3>
                <div class="amount">¥${(depositAmounts[booking.experienceId] || 45000).toLocaleString()}</div>
                <img src="cid:wechat-qr@orbit" alt="微信收款码" />
                <p class="note">打开微信扫一扫，支付定金即可锁定席位<br>尾款将在出发前15天结算</p>
              </div>

              <div style="text-align: center; margin-top: 20px;">
                <span class="status">⏳ 等待支付确认</span>
              </div>

              <p style="color: rgba(255,255,255,0.5); font-size: 13px; margin-top: 30px; text-align: center;">
                我们的团队将在 <strong style="color: #d4af37;">24小时内</strong> 与您联系确认更多细节。<br>
                如有任何问题，请回复此邮件或联系：orbit@spaceexploration.com
              </p>
            </div>
            <div class="footer">
              <p>ORBIT 太空旅游 · 超越地球 · 触及星辰</p>
              <p>© 2026 ORBIT Space Tourism</p>
            </div>
          </div>
        </body>
        </html>
      `
    };

    await transporter.sendMail(mailOptions);
    console.log(`✓ Email sent to ${booking.email}`);
    return true;
  } catch (error) {
    console.error('Email sending failed:', error.message);
    return false;
  }
};

// Data file setup — overridable so tests can run against a scratch file
const dataFile = process.env.BOOKINGS_FILE
  ? path.resolve(process.env.BOOKINGS_FILE)
  : path.join(__dirname, '../data/bookings.json');

if (!fs.existsSync(dataFile)) {
  fs.mkdirSync(path.dirname(dataFile), { recursive: true });
  fs.writeFileSync(dataFile, JSON.stringify([], null, 2));
}

const readBookings = () => {
  const data = fs.readFileSync(dataFile, 'utf8');
  const parsed = JSON.parse(data);
  if (!Array.isArray(parsed)) {
    throw new Error(`Booking store at ${dataFile} does not contain a JSON array`);
  }
  return parsed;
};

// Write to a sibling temp file and rename: rename is atomic on the same
// filesystem, so a crash mid-write leaves the previous store intact instead of
// truncating it.
const writeBookings = (bookings) => {
  const tmpFile = `${dataFile}.tmp`;
  fs.writeFileSync(tmpFile, JSON.stringify(bookings, null, 2));
  fs.renameSync(tmpFile, dataFile);
};

// Express 4 does not catch rejections from async handlers — an unhandled
// rejection takes the whole process down on Node 15+. Funnel them to next().
const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);

// GET all bookings
router.get('/', asyncHandler(async (req, res) => {
  const bookings = readBookings();
  res.json(bookings);
}));

// PATCH update booking status
const VALID_STATUSES = ['pending', 'confirmed', 'cancelled'];

router.patch('/:id/status', asyncHandler(async (req, res) => {
  const { status } = req.body;

  if (!VALID_STATUSES.includes(status)) {
    return res.status(400).json({
      error: `status must be one of: ${VALID_STATUSES.join(', ')}`
    });
  }

  const bookings = readBookings();
  const booking = bookings.find(b => b.id === req.params.id);
  if (!booking) return res.status(404).json({ error: 'Not found' });

  booking.status = status;

  // Send the confirmation once per booking, not every time the admin toggles
  // back through 'confirmed'.
  const shouldConfirm = status === 'confirmed' && !booking.confirmationSentAt;
  if (shouldConfirm) {
    booking.confirmationSentAt = new Date().toISOString();
  }

  writeBookings(bookings);

  if (shouldConfirm) {
    sendConfirmationEmail(booking).catch(console.error);
  }

  res.json(booking);
}));

const sendConfirmationEmail = async (booking) => {
  if (!emailConfigured()) {
    console.warn('SMTP not configured — skipping confirmation email for', booking.email);
    return false;
  }
  try {
    const transporter = nodemailer.createTransport(emailConfig);
    const fromEmail = process.env.FROM_EMAIL || emailConfig.auth.user;
    const depositAmounts = { suborbital: 45000, orbital: 174000, deepspace: 750000 };
    const deposit = depositAmounts[booking.experienceId] || 45000;

    const mailOptions = {
      from: `"ORBIT 太空旅游" <${fromEmail}>`,
      to: booking.email,
      subject: '✓ 预订确认成功 - 请尽快支付定金锁定您的星际旅程',
      attachments: [{
        filename: 'wechat-qr.png',
        path: path.join(__dirname, '../data/wechat-qr.png'),
        cid: 'wechat-qr-confirm@orbit'
      }],
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <style>
            body { font-family: 'Segoe UI', Arial, sans-serif; background: #0a0a0f; color: #fff; margin: 0; padding: 20px; }
            .container { max-width: 600px; margin: 0 auto; background: linear-gradient(135deg, #1a1a2e 0%, #0a0a0f 100%); border-radius: 16px; overflow: hidden; border: 1px solid rgba(7,193,96,0.4); }
            .header { background: linear-gradient(135deg, #07c160 0%, #06ad56 50%, #07c160 100%); padding: 40px; text-align: center; }
            .header h1 { color: #0a0a0f; margin: 0; font-size: 28px; letter-spacing: 0.2em; }
            .header p { color: #0a1a0f; margin: 10px 0 0; font-size: 14px; }
            .content { padding: 40px; }
            .booking-id { background: rgba(7,193,96,0.1); border: 1px solid rgba(7,193,96,0.3); border-radius: 8px; padding: 20px; margin-bottom: 30px; text-align: center; }
            .booking-id span { color: #07c160; font-size: 24px; font-weight: bold; letter-spacing: 0.1em; }
            .detail { display: flex; justify-content: space-between; padding: 15px 0; border-bottom: 1px solid rgba(255,255,255,0.1); }
            .detail:last-child { border-bottom: none; }
            .detail-label { color: rgba(255,255,255,0.5); }
            .detail-value { color: #fff; font-weight: 500; text-align: right; }
            .qr-section { background: linear-gradient(135deg, rgba(7,193,96,0.12) 0%, rgba(7,193,96,0.04) 100%); border: 2px solid rgba(7,193,96,0.35); border-radius: 16px; padding: 28px; margin-top: 24px; text-align: center; }
            .qr-section h3 { color: #07c160; margin: 0 0 6px 0; font-size: 20px; }
            .qr-section .amount { color: #07c160; font-size: 32px; font-weight: bold; margin-bottom: 16px; }
            .qr-section img { width: 200px; height: 200px; border-radius: 12px; border: 4px solid rgba(255,255,255,0.9); }
            .qr-section .note { color: rgba(255,255,255,0.4); font-size: 12px; margin-top: 12px; line-height: 1.6; }
            .footer { background: rgba(0,0,0,0.3); padding: 30px; text-align: center; color: rgba(255,255,255,0.4); font-size: 12px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>✓ 预订确认成功</h1>
              <p>ORBIT 太空旅游 · 您的星际旅程已锁定</p>
            </div>
            <div class="content">
              <p style="color: rgba(255,255,255,0.7);">尊敬的 <strong style="color: #fff;">${escapeHtml(booking.guestName)}</strong>，好消息！您的预订已确认成功。</p>

              <div class="booking-id">
                <div style="color: rgba(255,255,255,0.5); font-size: 12px; margin-bottom: 5px;">预订编号</div>
                <span>${booking.id.split('-')[0].toUpperCase()}</span>
              </div>

              <div class="detail">
                <span class="detail-label">体验类型</span>
                <span class="detail-value">${experienceNames[booking.experienceId] || booking.experienceId}</span>
              </div>
              <div class="detail">
                <span class="detail-label">预订日期</span>
                <span class="detail-value">${escapeHtml(booking.date)}</span>
              </div>
              <div class="detail">
                <span class="detail-label">人数</span>
                <span class="detail-value">${escapeHtml(booking.guests)} 人</span>
              </div>
              <div class="detail">
                <span class="detail-label">联系邮箱</span>
                <span class="detail-value">${escapeHtml(booking.email)}</span>
              </div>
              ${booking.phone ? `<div class="detail"><span class="detail-label">联系电话</span><span class="detail-value">${escapeHtml(booking.phone)}</span></div>` : ''}

              <div class="qr-section">
                <h3>💚 请尽快扫码支付定金</h3>
                <div class="amount">¥${deposit.toLocaleString()}</div>
                <img src="cid:wechat-qr-confirm@orbit" alt="微信收款码" />
                <p class="note">打开微信扫一扫，支付定金以锁定席位<br>支付时请备注您的预订编号</p>
              </div>

              <p style="color: rgba(255,255,255,0.5); font-size: 13px; margin-top: 30px; text-align: center;">
                付款后请回复此邮件告知转账单号，我们将为您确认到账。<br>
                如有任何问题，请回复此邮件或联系：orbit@spaceexploration.com
              </p>
            </div>
            <div class="footer">
              <p>ORBIT 太空旅游 · 超越地球 · 触及星辰</p>
              <p>© 2026 ORBIT Space Tourism</p>
            </div>
          </div>
        </body>
        </html>
      `
    };

    await transporter.sendMail(mailOptions);
    console.log(`✓ Confirmation email sent to ${booking.email}`);
    return true;
  } catch (error) {
    console.error('Confirmation email sending failed:', error.message);
    return false;
  }
};

// POST create booking
// @route POST /api/bookings
// @tags Bookings
// @param {object} body - Booking data
// @return {object} Created booking object
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const VALID_EXPERIENCE_IDS = ['suborbital', 'orbital', 'deepspace'];

const MAX_GUESTS = 20;
const MAX_NAME_LENGTH = 100;
const MAX_PHONE_LENGTH = 32;
const MAX_EMAIL_LENGTH = 254; // RFC 5321 limit
const ONE_DAY_MS = 24 * 60 * 60 * 1000;
const MAX_LEAD_TIME_MS = 3 * 365 * ONE_DAY_MS;

router.post('/', bookingLimiter, asyncHandler(async (req, res) => {
  const { experienceId, guestName, email, phone, guests, date } = req.body;

  if (!experienceId || !guestName || !email || !date) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  if (String(email).length > MAX_EMAIL_LENGTH || !EMAIL_PATTERN.test(String(email))) {
    return res.status(400).json({ error: 'Invalid email address' });
  }

  if (!VALID_EXPERIENCE_IDS.includes(experienceId)) {
    return res.status(400).json({ error: 'Unknown experienceId' });
  }

  // Upper bounds as well as lower: without them a booking for 10^9 guests or a
  // departure in the year 3000 is accepted and stored.
  const guestCount = Number(guests ?? 1);
  if (!Number.isInteger(guestCount) || guestCount < 1 || guestCount > MAX_GUESTS) {
    return res.status(400).json({
      error: `guests must be an integer between 1 and ${MAX_GUESTS}`
    });
  }

  if (String(guestName).trim().length === 0 || String(guestName).length > MAX_NAME_LENGTH) {
    return res.status(400).json({
      error: `guestName must be between 1 and ${MAX_NAME_LENGTH} characters`
    });
  }

  if (phone && String(phone).length > MAX_PHONE_LENGTH) {
    return res.status(400).json({ error: 'phone is too long' });
  }

  const departure = Date.parse(date);
  if (Number.isNaN(departure)) {
    return res.status(400).json({ error: 'Invalid date' });
  }
  if (departure < Date.now() - ONE_DAY_MS) {
    return res.status(400).json({ error: 'date must not be in the past' });
  }
  if (departure > Date.now() + MAX_LEAD_TIME_MS) {
    return res.status(400).json({ error: 'date is too far in the future' });
  }

  const newBooking = {
    id: uuidv4(),
    experienceId,
    guestName,
    email,
    phone: phone || '',
    guests: guestCount,
    date,
    status: 'pending',
    createdAt: new Date().toISOString()
  };

  const bookings = readBookings();
  bookings.push(newBooking);
  writeBookings(bookings);

  // Send confirmation email asynchronously
  sendBookingEmail(newBooking).catch(console.error);

  res.status(201).json(newBooking);
}));

module.exports = router;