import { test, expect, describe, beforeAll, afterAll, afterEach } from 'vitest';
import fs from 'fs';
import path from 'path';
import request from 'supertest';

// NODE_ENV=test and BOOKINGS_FILE are set by vitest.config.js, so importing the
// app here already picks up the scratch data file and skips rate limiting.
import app from '../server/app.js';

const dataFile = path.resolve(process.env.BOOKINGS_FILE);

// Relative to today, so the suite does not start failing once a hardcoded
// date drifts into the past and trips the "not in the past" rule.
const daysFromNow = (days) =>
  new Date(Date.now() + days * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);

const validBooking = {
  experienceId: 'suborbital',
  guestName: '测试用户',
  email: 'test@example.com',
  phone: '13800138000',
  guests: 1,
  date: daysFromNow(30),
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

    test('rejects a date in the past', async () => {
      const res = await request(app)
        .post('/api/bookings')
        .send({ ...validBooking, date: daysFromNow(-30) });
      expect(res.status).toBe(400);
    });

    test('rejects a date beyond the booking horizon', async () => {
      const res = await request(app)
        .post('/api/bookings')
        .send({ ...validBooking, date: daysFromNow(365 * 10) });
      expect(res.status).toBe(400);
    });

    test('rejects an absurd guest count', async () => {
      const res = await request(app)
        .post('/api/bookings')
        .send({ ...validBooking, guests: 1000000 });
      expect(res.status).toBe(400);
    });

    test('rejects an over-long guest name', async () => {
      const res = await request(app)
        .post('/api/bookings')
        .send({ ...validBooking, guestName: 'x'.repeat(500) });
      expect(res.status).toBe(400);
    });

    test('rejects a blank guest name', async () => {
      const res = await request(app)
        .post('/api/bookings')
        .send({ ...validBooking, guestName: '   ' });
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
  // readBookings() throws inside async handlers, and Express 4 does not catch
  // rejections from those — an unhandled rejection takes the whole process
  // down on Node 15+. Every route that reads the store must survive it, so
  // each one is covered separately: POST was left unwrapped when GET and PATCH
  // were fixed, and a GET-only test did not notice.
  const corrupt = ['not json at all', '{"bookings":[]}', ''];

  afterEach(() => {
    fs.writeFileSync(dataFile, '[]');
  });

  for (const contents of corrupt) {
    const label = contents === '' ? '(empty file)' : contents.slice(0, 20);

    test(`GET /api/bookings returns 500 for ${label}`, async () => {
      fs.writeFileSync(dataFile, contents);
      const res = await request(app).get('/api/bookings');
      expect(res.status).toBe(500);
    });

    test(`POST /api/bookings returns 500 for ${label}`, async () => {
      fs.writeFileSync(dataFile, contents);
      const res = await request(app).post('/api/bookings').send(validBooking);
      expect(res.status).toBe(500);
    });

    test(`PATCH /api/bookings/:id/status returns 500 for ${label}`, async () => {
      fs.writeFileSync(dataFile, contents);
      const res = await request(app)
        .patch('/api/bookings/some-id/status')
        .send({ status: 'confirmed' });
      expect(res.status).toBe(500);
    });
  }
});

describe('Unknown API routes', () => {
  test('return a JSON 404', async () => {
    const res = await request(app).get('/api/does-not-exist');
    expect(res.status).toBe(404);
    expect(res.body.error).toBeDefined();
  });
});
