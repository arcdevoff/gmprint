import express from 'express';
import pool from '../config/db.js';
import {
  addAddressValidation,
  updateProfileValidation,
  updateUserAddressValidation,
} from '../validations/user.js';
import validationError from '../utils/validationError.js';
import { body } from 'express-validator';

const router = express.Router();

// profile
router
  .get('/profile', async (req, res) => {
    try {
      const user = await pool.query(
        `
        SELECT users.email, users.name, users.phone_number, users.role, users.status,
        jsonb_agg(
            jsonb_build_object('id', user_addresses.id, 'address', user_addresses.address, 'comment', user_addresses.comment, 'person', user_addresses.person, 'phone_number', user_addresses.phone_number)
            ORDER BY user_addresses.id DESC
        ) AS addresses
        FROM users
        LEFT JOIN user_addresses ON users.id = user_addresses.user_id
        WHERE users.id = $1
        GROUP BY users.email, users.name, users.phone_number, users.role, users.status;
      `,
        [req.user.id],
      );

      if (!user.rows[0]) {
        throw new Error();
      }

      res.status(200).json({
        ...user.rows[0],
      });
    } catch (error) {
      console.warn(error);
      res.sendStatus(401);
    }
  })
  .patch('/profile', updateProfileValidation, validationError, async (req, res) => {
    try {
      const { name, phone_number } = req.body;
      const user = await pool.query('SELECT * FROM users WHERE id = $1', [req.user.id]);

      if (!user.rows[0]) {
        throw new Error();
      }

      if (user.rows[0].phone_number !== phone_number) {
        const phoneNumberAvailable = await pool.query(
          'SELECT * FROM users WHERE phone_number = $1',
          [phone_number],
        );

        if (phoneNumberAvailable.rows[0]) {
          return res.status(400).json({
            message: 'Номер телефона занят',
          });
        }
      }

      if (user.rows[0].phone_number !== phone_number || user.rows[0].name !== name) {
        await pool.query('UPDATE users SET name = $1, phone_number = $2 WHERE id = $3', [
          name,
          phone_number,
          req.user.id,
        ]);
      }

      res.status(200).json({
        message: 'Успшено!',
      });
    } catch (error) {
      console.warn(error);
      res.sendStatus(401);
    }
  });

// confirm
router.post('/confirm', body('token').isLength({ min: 15 }), async (req, res) => {
  try {
    const { token } = req.body;
    const user_id = req.user.id;

    const email_verification = await pool.query(
      'SELECT user_id FROM email_verification_tokens WHERE user_id = $1 AND token = $2',
      [user_id, token],
    );

    if (!email_verification.rows[0]) {
      throw new Error();
    }

    await pool.query('UPDATE users SET status = 1 WHERE id = $1', [user_id]);
    await pool.query('DELETE FROM email_verification_tokens WHERE id = $1', [user_id]);

    res.sendStatus(200);
  } catch (error) {
    res.sendStatus(400);
  }
});

// address
router
  .post('/address', addAddressValidation, validationError, async (req, res) => {
    try {
      const { address, person, phone_number, comment } = req.body;

      const user_address = await pool.query(
        'INSERT INTO user_addresses (address, person, phone_number, comment, user_id) VALUES ($1, $2, $3, $4, $5) RETURNING address, phone_number, person, comment, id',
        [address, person, phone_number, comment, req.user.id],
      );

      if (user_address.rowCount === 0) {
        throw new Error();
      }

      res.status(200).json({
        ...user_address.rows[0],
      });
    } catch (error) {
      console.log(error);
      res.status(400).json({
        message: 'Ошибка',
      });
    }
  })
  .patch('/address/:id', updateUserAddressValidation, validationError, async (req, res) => {
    try {
      const { id } = req.params;
      if (!id) throw new Error();

      const { phone_number, comment, person } = req.body;
      const address = await pool.query(
        'UPDATE user_addresses SET phone_number = $1, comment = $2, person = $3 WHERE id = $4 AND user_id = $5',
        [phone_number, comment, person, id, req.user.id],
      );

      if (address.rowCount === 0) {
        throw new Error();
      }

      res.status(200).json({
        message: 'Успшено!',
      });
    } catch (error) {
      res.status(400).json({
        message: 'Ошибка',
      });
    }
  })
  .delete('/address/:id', async (req, res) => {
    try {
      const { id } = req.params;
      if (!id) throw new Error();

      const address = await pool.query(
        'DELETE FROM user_addresses WHERE id = $1 AND user_id = $2',
        [id, req.user.id],
      );

      if (!address.rowCount) {
        throw new Error();
      }

      res.sendStatus(200);
    } catch (error) {
      console.error(error);
      res.sendStatus(500);
    }
  });

// cart
router.get('/cart', async (req, res) => {
  try {
    const { ids } = req.query;
    let query;

    if (ids) {
      query = 'SELECT id FROM orders WHERE user_id = $1 AND status = 0';
    } else {
      query = `
      SELECT orders.*, jsonb_agg(jsonb_build_object('id', designs.id, 'url', designs.url) ORDER BY designs.id ASC) AS designs
      FROM orders
      LEFT JOIN designs ON orders.id = designs.order_id
      WHERE orders.user_id = $1 AND orders.status = 0
      GROUP BY orders.id
      `;
    }

    const orders = await pool.query(query, [req.user.id]);

    res.status(200).json({
      result: orders.rows,
    });
  } catch (error) {
    console.log(error);
    res.sendStatus(400);
  }
});

export default router;
