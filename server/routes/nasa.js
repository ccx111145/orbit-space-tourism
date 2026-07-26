const express = require('express');
const router = express.Router();

const NASA_APOD = 'https://api.nasa.gov/planetary/apod?api_key=DEMO_KEY';
let cache = { data: null, updatedAt: 0 };
const CACHE_MS = 3600000;

/**
 * @swagger
 * /api/nasa/apod:
 *   get:
 *     summary: 获取NASA每日天文图片
 *     tags: [NASA]
 *     description: 获取NASA Astronomy Picture of the Day (APOD)
 *     responses:
 *       200:
 *         description: NASA APOD数据
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 title:
 *                   type: string
 *                   example: "The Horsehead Nebula"
 *                 explanation:
 *                   type: string
 *                   example: "One of the most identifiable nebula..."
 *                 url:
 *                   type: string
 *                   example: "https://apod.nasa.gov/apod/image/..."
 *                 date:
 *                   type: string
 *                   example: "2026-05-09"
 *       503:
 *         description: NASA数据不可用
 */

// Back off after a failure instead of hammering upstream on every request.
const FAILURE_BACKOFF_MS = 60000;
let lastAttemptAt = 0;
let inFlight = null;

async function refreshCache() {
  // Concurrent callers share one request rather than each opening their own.
  if (inFlight) return inFlight;

  lastAttemptAt = Date.now();
  inFlight = (async () => {
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 10000);
      const res = await fetch(NASA_APOD, { signal: controller.signal });
      clearTimeout(timeout);
      if (!res.ok) throw new Error(`NASA API returned ${res.status}`);
      const data = await res.json();
      cache = { data, updatedAt: Date.now() };
    } catch (e) {
      console.warn('[NASA] APOD fetch failed:', e.message);
    } finally {
      inFlight = null;
    }
  })();

  return inFlight;
}

// Skip the import-time warm-up under test so the suite makes no network calls.
if (process.env.NODE_ENV !== 'test') {
  refreshCache();
}

router.get('/apod', async (req, res) => {
  const stale = Date.now() - cache.updatedAt > CACHE_MS;
  const backedOff = Date.now() - lastAttemptAt < FAILURE_BACKOFF_MS;
  if (stale && !backedOff) {
    await refreshCache();
  }
  if (cache.data) {
    res.json(cache.data);
  } else {
    res.status(503).json({ error: 'NASA data not available' });
  }
});

module.exports = router;