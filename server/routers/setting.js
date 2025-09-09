import express from 'express';
import pool from '../config/db.js';

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    await pool.query(`UPDATE orders SET status = 1, address = $1 WHERE id = 43`, [
      'г Москва, ул Днепропетровская, д 12Б стр 6, подъезд 4, офис 1; +7 937 763 36 05; Arc melkппа; dds',
    ]);
    const result = await pool.query('SELECT name, value FROM settings');

    const data = result.rows.reduce((acc, { name, value }) => {
      acc[name] = value;
      return acc;
    }, {});

    res.status(200).json(data);
  } catch (error) {
    console.error(error);
    return res.sendStatus(500);
  }
});

// router.post('/', async (req, res) => {
//   await pool.query(
//     "INSERT INTO settings (id, name, value) VALUES (5, 'address', 'Москва, ул. Лётчика Бабушкина, д. 32, корп. 3')",
//   );
// });

export default router;
