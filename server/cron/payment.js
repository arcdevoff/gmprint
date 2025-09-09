import pool from '../config/db.js';
import { DateTime } from 'luxon';

// every 3 hours

const time = DateTime.now().setZone('Europe/Moscow').toUnixInteger();

const payments = await pool.query('SELECT * FROM payments');
payments.rows.map(async (obj) => {
  const millisecondsDiff = (time - obj.created_at) * 1000;
  const hoursDiff = millisecondsDiff / (1000 * 60 * 60);

  if (hoursDiff >= 3) {
    await pool.query('DELETE FROM payments WHERE id = $1', [obj.id]);
  }
});
