import { test, expect, describe, beforeAll, afterAll } from 'vitest';
import fs from 'fs';
import path from 'path';
import request from 'supertest';

// NODE_ENV=test and BOOKINGS_FILE are set by vitest.config.js, so importing the
// app here already picks up the scratch data file and skips rate limiting.
import app from '../server/app.js';

const dataFile = path.resolve(process.env.BOOKINGS_FILE);

const validBooking = {
  experienceId: 'suborbital',
  guestName: '测试用户',
  email: 'test@example.com',
  phone: '13800138000',
  guests: 1,
  date: '2026-06-01',
};

// Top level so the scratch store outlives every describe block below.
beforeAll(() => {
  fs.mkdirSync(path.dirname(dataFile), { recursive: true });
  fs.writeFileSync(dataFile, '[]');
});

afterAll(() => {
  // Remove only what this suite created, not the whole directory.
  fs.rmSync(dataFile, { force: true });
  fs.rmSync(`${dataFile}.tmp`, { force: true });
});

describe('Bookings API', () => {
  describe('GET /api/bookings', () => {
    test('returns a bookings array', async () => {
      const res = await request(app).get('/api/bookings');
      expect(res.status).toBe(200);
      expect(Array.isArray(res.body)).toBe(true);
    });
  });

  describe('POST /api/bookings', () => {
    test('rejects missing required fields', async () => {
      const res = await request(app)
        .post('/api/bookings')
        .send({ guestName: 'Test' });
      expect(res.status).toBe(400);
      expect(res.body.error).toBeDefined();
    });

    test('rejects an invalid email', async () => {
      const res = await request(app)
        .post('/api/bookings')
        .send({ ...validBooking, email: 'invalid-email' });
      expect(res.status).toBe(400);
      expect(res.body.error).toBeDefined();
    });

    test('rejects an unknown experienceId', async () => {
      const res = await request(app)
        .post('/api/bookings')
        .send({ ...validBooking, experienceId: 'teleport' });
      expect(res.status).toBe(400);
    });

    test('rejects a non-positive guest count', async () => {
      const res = await request(app)
        .post('/api/bookings')
        .send({ ...validBooking, guests: 0 });
      expect(res.status).toBe(400);
    });

    test('rejects an unparseable date', async () => {
      const res = await request(app)
        .post('/api/bookings')
        .send({ ...validBooking, date: 'not-a-date' });
      expect(res.status).toBe(400);
    });

    test('creates a booking from valid data', async () => {
      const res = await request(app).post('/api/bookings').send(validBooking);
      expect(res.status).toBe(201);
      expect(res.body.id).toBeDefined();
      expect(res.body.status).toBe('pending');
      expect(res.body.guests).toBe(1);
    });

    test('persists the created booking', async () => {
      const created = await request(app).post('/api/bookings').send(validBooking);
      const list = await request(app).get('/api/bookings');
      expect(list.body.some(b => b.id === created.body.id)).toBe(true);
    });
  });

  describe('PATCH /api/bookings/:id/status', () => {
    test('returns 404 for a non-existent booking', async () => {
      const res = await request(app)
        .patch('/api/bookings/non-existent-id/status')
        .send({ status: 'confirmed' });
      expect(res.status).toBe(404);
    });

    test('rejects an invalid status value', async () => {
      const created = await request(app).post('/api/bookings').send(validBooking);
      const res = await request(app)
        .patch(`/api/bookings/${created.body.id}/status`)
        .send({ status: 'teleported' });
      expect(res.status).toBe(400);
    });

    test('updates the status of an existing booking', async () => {
      const created = await request(app).post('/api/bookings').send(validBooking);
      const res = await request(app)
        .patch(`/api/bookings/${created.body.id}/status`)
        .send({ status: 'cancelled' });
      expect(res.status).toBe(200);
      expect(res.body.status).toBe('cancelled');
    });
  });
});

describe('Experiences API', () => {
  test('GET /api/experiences returns at least three packages', async () => {
    const res = await request(app).get('/api/experiences');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThanOrEqual(3);
  });

  test('every experience id is bookable', async () => {
    const res = await request(app).get('/api/experiences');
    for (const experience of res.body) {
      const booking = await request(app)
        .post('/api/bookings')
        .send({ ...validBooking, experienceId: experience.id });
      expect(booking.status).toBe(201);
    }
  });
});

describe('Health Check', () => {
  test('GET /api/health returns ok', async () => {
    const res = await request(app).get('/api/health');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ok');
  });
});

describe('Corrupt booking store', () => {
  // Previously readBookings() threw inside an async handler, which Express 4
  // does not catch — the rejection took the whole process down.
  test('returns 500 instead of crashing the process', async () => {
    fs.writeFileSync(dataFile, 'not json at all');
    const res = await request(app).get('/api/bookings');
    expect(res.status).toBe(500);
    fs.writeFileSync(dataFile, '[]');
  });

  test('rejects a store that is valid JSON but not an array', async () => {
    fs.writeFileSync(dataFile, '{"bookings":[]}');
    const res = await request(app).get('/api/bookings');
    expect(res.status).toBe(500);
    fs.writeFileSync(dataFile, '[]');
  });
});

describe('Unknown API routes', () => {
  test('return a JSON 404', async () => {
    const res = await request(app).get('/api/does-not-exist');
    expect(res.status).toBe(404);
    expect(res.body.error).toBeDefined();
  });
});
