import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'node',
    globals: true,
    include: ['**/*.test.js'],
    // Point the booking store at a scratch file so the suite never mutates
    // server/data/bookings.json. Set here because routes/bookings.js reads it
    // at module load, before any test body runs.
    env: {
      NODE_ENV: 'test',
      BOOKINGS_FILE: './.tmp/bookings.test.json',
    },
  },
});
