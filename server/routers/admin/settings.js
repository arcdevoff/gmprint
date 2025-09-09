import express from 'express';
import pool from '../../config/db.js';
import { updateSettingsValidation } from '../../validations/admin/settings.js';
import validationError from '../../utils/validationError.js';

const router = express.Router();

router.patch('/', updateSettingsValidation, validationError, async (req, res) => {
  try {
    const settings = await pool.query('SELECT name, value FROM settings');

    settings.rows.map(async (obj) => {
      if (req.body[obj.name] && req.body[obj.name] !== obj.value) {
        await pool.query('UPDATE settings SET value = $1 WHERE name = $2', [
          req.body[obj.name],
          obj.name,
        ]);
      }
    });

    res.status(200).json({
      message: 'Успешно!',
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: 'Ошибка /admin/settings',
    });
  }
});

export default router;
