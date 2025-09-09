import pool from '../config/db.js';
import { DateTime } from 'luxon';
import fs from 'fs';

// every 7 days

const domain = 'http://localhost:5000';
const time = DateTime.now().setZone('Europe/Moscow').toUnixInteger();

const orders = await pool.query('SELECT * FROM orders WHERE status = 0');

orders.rows.map(async (obj) => {
  const millisecondsDiff = (time - obj.created_at) * 1000;
  const hoursDiff = millisecondsDiff / (1000 * 60 * 60);

  if (hoursDiff >= 720) {
    const designs = await pool.query('SELECT * FROM designs WHERE order_id = $1', [obj.id]);

    designs.rows.map(async (design) => {
      if (design.url.includes(domain)) {
        const modifiedUrl = design.url.replace(domain + '/', '');
        fs.unlinkSync(modifiedUrl);
      }

      await pool.query('DELETE FROM designs WHERE id = $1', [design.id]);
    });

    await pool.query('DELETE FROM orders WHERE id = $1', [obj.id]);
  }
});
