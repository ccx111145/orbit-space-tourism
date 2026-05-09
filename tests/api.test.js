const { test, expect, describe, beforeAll, afterAll } = require('vitest');
const express = require('express');
const bookingsRouter = require('../server/routes/bookings');

const createTestApp = () => {
  const app = express();
  app.use(express.json());
  app.use('/api/bookings', bookingsRouter);
  app.use((err, req, res, next) => {
    res.status(500).json({ error: err.message });
  });
  return app;
};

describe('Bookings API', () => {
  let app;

  beforeAll(() => {
    app = createTestApp();
  });

  describe('GET /api/bookings', () => {
    test('should return bookings array', async () => {
      const res = await fetch('http://localhost:3001/api/bookings');
      expect(res.status).toBe(200);
      const data = await res.json();
      expect(Array.isArray(data)).toBe(true);
    });
  });

  describe('POST /api/bookings', () => {
    test('should reject missing required fields', async () => {
      const res = await fetch('http://localhost:3001/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ guestName: 'Test' }),
      });
      expect(res.status).toBe(400);
      const data = await res.json();
      expect(data.error).toBeDefined();
    });

    test('should reject invalid email', async () => {
      const res = await fetch('http://localhost:3001/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          experienceId: 'suborbital',
          guestName: 'Test User',
          email: 'invalid-email',
          date: '2026-06-01'
        }),
      });
      expect(res.status).toBe(400);
    });

    test('should create booking with valid data', async () => {
      const bookingData = {
        experienceId: 'suborbital',
        guestName: '测试用户',
        email: 'test@example.com',
        phone: '13800138000',
        guests: 1,
        date: '2026-06-01'
      };
      const res = await fetch('http://localhost:3001/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bookingData),
      });
      expect(res.status).toBe(201);
      const data = await res.json();
      expect(data.id).toBeDefined();
      expect(data.status).toBe('pending');
    });
  });

  describe('PATCH /api/bookings/:id/status', () => {
    test('should return 404 for non-existent booking', async () => {
      const res = await fetch('http://localhost:3001/api/bookings/non-existent-id/status', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: 'confirmed' }),
      });
      expect(res.status).toBe(404);
    });
  });
});

describe('Experiences API', () => {
  test('GET /api/experiences should return array', async () => {
    const res = await fetch('http://localhost:3001/api/experiences');
    expect(res.status).toBe(200);
    const data = await res.json();
    expect(Array.isArray(data)).toBe(true);
    expect(data.length).toBeGreaterThanOrEqual(3);
  });
});

describe('Health Check', () => {
  test('GET /api/health should return ok', async () => {
    const res = await fetch('http://localhost:3001/api/health');
    expect(res.status).toBe(200);
    const data = await res.json();
    expect(data.status).toBe('ok');
  });
});