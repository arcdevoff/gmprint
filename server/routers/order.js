import express from 'express';
import {
  changeDesignCommentValidation,
  createOrderValidation,
  updateOrderValidation,
} from '../validations/order.js';
import validationError from '../utils/validationError.js';
import pool from '../config/db.js';
import fs from 'fs';
import { DateTime } from 'luxon';

const router = express.Router();

router
  .get('/', async (req, res) => {
    try {
      const { page, limit, search, status } = req.query;
      const skip = (page - 1) * limit;

      if (!page || !limit || !status) {
        throw new Error();
      }

      const orders = await pool.query(
        `
        SELECT orders.*, 
        jsonb_agg(jsonb_build_object('id', designs.id, 'url', designs.url) ORDER BY designs.id ASC) AS designs,
        jsonb_build_object('id', design_statuses.id, 'name', design_statuses.name, 'status', design_statuses.status) AS design_status,
        jsonb_build_object('name', delivery_statuses.name) AS delivery_status
        FROM orders
        LEFT JOIN designs ON orders.id = designs.order_id
        LEFT JOIN design_statuses ON orders.design_status = design_statuses.id
        LEFT JOIN delivery_statuses ON orders.delivery_status = delivery_statuses.id
        WHERE orders.user_id = $1 AND orders.status = $2 AND COALESCE(orders.id::text, '') ILIKE $3
        GROUP BY orders.id, design_statuses.id, design_statuses.name, design_statuses.status, delivery_statuses.name
        ORDER BY orders.id DESC
        LIMIT $4 OFFSET $5
        `,
        [req.user.id, status, `%${search ? search : ''}%`, limit, skip],
      );

      const countResult = await pool.query(
        `SELECT COUNT(*) FROM orders WHERE COALESCE(id::text, '') ILIKE $1 AND user_id = $2 AND status = $3`,
        [`%${search ? search : ''}%`, req.user.id, status],
      );

      const count = countResult.rows[0].count;
      const pages = Math.ceil(count / limit);

      res.status(200).json({
        result: orders.rows,
        pages,
      });
    } catch (error) {
      console.log(error);
      res.sendStatus(400);
    }
  })
  .post('/', createOrderValidation, validationError, async (req, res) => {
    try {
      const orders = [];
      const { count, params, calc } = req.body;
      const price = params.price;

      if (Number(price.value) < 1) {
        throw new Error();
      }

      const user = await pool.query('SELECT * FROM users WHERE id = $1', [req.user.id]);

      if (user.rowCount === 0 || !user.rows[0].status) {
        throw new Error();
      }

      const created_at = DateTime.now().setZone('Europe/Moscow').toUnixInteger();
      const query = `
      INSERT INTO orders (calc, params, price, address, user_id, delivery_status, status, design_comment, design_status, created_at)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
      RETURNING id
    `;

      const values = [
        calc,
        params,
        (price.value / count).toFixed(0),
        null,
        req.user.id,
        null,
        0,
        '',
        null,
        created_at,
      ];

      const insertPromises = Array.from({ length: count }, () => pool.query(query, values));
      const results = await Promise.all(insertPromises);

      results.forEach((result) => {
        orders.push(result.rows[0]);
      });

      res.status(200).json({
        result: orders,
      });
    } catch (error) {
      console.error(error);
      res.status(400).json({
        message: 'Ошибка при добавлении в корзину',
      });
    }
  });

router.patch(
  '/:id/design/comment',
  changeDesignCommentValidation,
  validationError,
  async (req, res) => {
    try {
      const { id } = req.params;
      const { comment } = req.body;

      const order = await pool.query(
        'UPDATE orders SET design_comment = $1 WHERE id = $2 AND user_id = $3',
        [comment, id, req.user.id],
      );

      if (order.rowCount === 0) {
        throw new Error();
      }

      res.status(200).json({
        message: 'Успешно!',
      });
    } catch (error) {
      console.error(error);
      res.status(400).json({
        message: 'Ошибка',
      });
    }
  },
);

router
  .get('/:id', async (req, res) => {
    try {
      const { id } = req.params;
      if (!id) throw new Error();

      const order = await pool.query(
        'SELECT * FROM orders WHERE id = $1 AND status = $2 AND user_id = $3',
        [id, 0, req.user.id],
      );

      if (order.rowCount === 0) {
        throw new Error();
      }

      res.status(200).json({
        ...order.rows[0],
      });
    } catch (error) {
      console.error(error);
      res.status(400).json({
        message: 'Ошибка',
      });
    }
  })
  .patch('/:id', updateOrderValidation, validationError, async (req, res) => {
    try {
      const { id } = req.params;
      const { params } = req.body;
      const price = params.price.value;
      if (!id) throw new Error();

      const order = await pool.query(
        'UPDATE orders SET price = $1, params = $2 WHERE id = $3 AND status = $4 AND user_id = $5',
        [price, params, id, 0, req.user.id],
      );

      if (order.rowCount === 0) {
        throw new Error();
      }

      res.sendStatus(200);
    } catch (error) {
      console.error(error);
      res.status(400).json({
        message: 'Ошибка',
      });
    }
  })
  .delete('/:id', async (req, res) => {
    try {
      const { id } = req.params;
      if (!id) throw new Error();
      const domain = process.env.DOMAIN;
      const orderRows = await pool.query(
        `
        SELECT orders.*, jsonb_agg(jsonb_build_object('id', designs.id, 'url', designs.url) ORDER BY designs.id ASC) AS designs
        FROM orders
        LEFT JOIN designs ON orders.id = designs.order_id
        WHERE orders.id = $1 AND orders.user_id = $2 AND orders.status = $3
        GROUP BY orders.id
        `,
        [id, req.user.id, 0],
      );

      if (orderRows.rowCount === 0) {
        throw new Error();
      }

      const order = orderRows.rows[0];

      if (order.designs[0].id) {
        let designsIds = [];

        order.designs.forEach((obj) => {
          if (obj.url.includes(domain)) {
            const modifiedUrl = obj.url.replace(domain + '/', '');
            fs.unlinkSync(modifiedUrl);
          }

          designsIds.push(obj.id);
        });

        await pool.query('DELETE FROM designs WHERE id = ANY ($1::int[])', [designsIds]);
      }

      await pool.query('DELETE FROM orders WHERE id = $1', [id]);

      res.status(200).json({
        message: 'Успешно!',
      });
    } catch (error) {
      console.error(error);
      res.status(400).json({
        message: 'Ошибка',
      });
    }
  });

router.patch('/:id/comment', changeDesignCommentValidation, validationError, async (req, res) => {
  try {
    const { id } = req.params;
    const { comment } = req.body;

    const order = await pool.query(
      'UPDATE orders SET comment = $1 WHERE id = $2 AND user_id = $3',
      [comment, id, req.user.id],
    );

    if (order.rowCount === 0) {
      throw new Error();
    }

    res.status(200).json({
      message: 'Успешно!',
    });
  } catch (error) {
    console.error(error);
    res.status(400).json({
      message: 'Ошибка',
    });
  }
});

export default router;
