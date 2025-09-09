import express from 'express';
import pool from '../../config/db.js';
import { body } from 'express-validator';
import validationError from '../../utils/validationError.js';
import { updateUserValidation } from '../../validations/admin/user.js';

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const { page, limit, search } = req.query;
    const skip = (page - 1) * limit;

    const users = await pool.query(
      'SELECT id, name, email, phone_number, status, role FROM users WHERE name ILIKE $1 OR email ILIKE $1 OR phone_number ILIKE $1 ORDER BY id DESC LIMIT $2 OFFSET $3',
      [`%${search ? search : ''}%`, limit, skip],
    );

    const countResult = await pool.query(
      'SELECT COUNT(*) FROM users WHERE name ILIKE $1 OR email ILIKE $1 OR phone_number ILIKE $1',
      [`%${search ? search : ''}%`],
    );

    const count = countResult.rows[0].count;

    const pages = Math.ceil(count / limit);

    res.status(200).json({
      result: users.rows,
      pages,
    });
  } catch (err) {
    console.error(err);
    res.sendStatus(500);
  }
});

router
  .get('/:id', async (req, res) => {
    try {
      const { id } = req.params;
      if (!id) throw new Error();

      const user = await pool.query(
        'SELECT name, email, phone_number, status, role FROM users WHERE id = $1',
        [id],
      );

      if (!user.rows[0]) {
        throw new Error();
      }

      res.status(200).json({
        ...user.rows[0],
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({
        message: 'Пользователь не найден',
      });
    }
  })
  .patch('/:id', updateUserValidation, validationError, async (req, res) => {
    try {
      const { id } = req.params;
      if (!id) throw new Error();
      const { name, email, role, phone_number } = req.body;
      const user = await pool.query('SELECT * FROM users WHERE id = $1', [id]);

      if (!user.rows[0]) {
        throw new Error();
      }

      if (user.rows[0].email !== email) {
        const isBusyEmail = await pool.query('SELECT COUNT(*) FROM users WHERE email = $1', [
          email,
        ]);

        if (isBusyEmail.rows[0].count > 0) {
          res.status(400).json({
            message: 'E-mail занят',
          });
        }
      }

      if (user.rows[0].phone_number !== phone_number) {
        const isBusyPhoneNumber = await pool.query(
          'SELECT COUNT(*) FROM users WHERE phone_number = $1',
          [phone_number],
        );

        if (isBusyPhoneNumber.rows[0].count > 0) {
          res.status(400).json({
            message: 'Номер телефона занят',
          });
        }
      }

      await pool.query(
        'UPDATE users SET name = $1, email = $2, phone_number = $3, role = $4 WHERE id = $5',
        [name, email, phone_number, role, id],
      );

      res.status(200).json({
        message: 'Успшено!',
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({
        message: 'Ошибка',
      });
    }
  })
  .delete('/:id', async (req, res) => {
    try {
      const { id } = req.params;
      if (!id) throw new Error();

      const user = await pool.query('DELETE FROM users WHERE id = $1', [id]);

      if (!user.rowCount) {
        throw new Error();
      }

      res.sendStatus(200);
    } catch (error) {
      console.log(error);
      res.sendStatus(500);
    }
  });

export default router;
