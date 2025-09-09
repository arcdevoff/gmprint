import express from 'express';
import pool from '../../config/db.js';
import fs from 'fs';

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const { page, limit, search, status } = req.query;
    const skip = (page - 1) * limit;

    const orders = await pool.query(
      `
        SELECT orders.*, 
        jsonb_agg(jsonb_build_object('id', designs.id, 'url', designs.url) ORDER BY designs.id ASC) AS designs,
        jsonb_build_object('id', design_statuses.id, 'name', design_statuses.name, 'status', design_statuses.status) AS design_status,
        jsonb_build_object('name', delivery_statuses.name) AS delivery_status,
        jsonb_build_object('id', users.id, 'email', users.email, 'phone_number', users.phone_number) AS user
        FROM orders
        LEFT JOIN designs ON orders.id = designs.order_id
        LEFT JOIN design_statuses ON orders.design_status = design_statuses.id
        LEFT JOIN delivery_statuses ON orders.delivery_status = delivery_statuses.id
        LEFT JOIN users ON orders.user_id = users.id
        WHERE orders.status = $1 AND COALESCE(orders.id::text, '') ILIKE $2
        GROUP BY orders.id, design_statuses.id, design_statuses.name, design_statuses.status, delivery_statuses.name, users.id, users.email, users.phone_number
        ORDER BY orders.id DESC
        LIMIT $3 OFFSET $4
        `,
      [status, `%${search ? search : ''}%`, limit, skip],
    );

    const countResult = await pool.query(
      `SELECT COUNT(*) FROM orders WHERE COALESCE(id::text, '') ILIKE $1 AND status = $2`,
      [`%${search ? search : ''}%`, status],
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
});

router
  .get('/:id', async (req, res) => {
    try {
      const { id } = req.params;
      if (!id) throw new Error();

      const order = await pool.query('SELECT * FROM orders WHERE id = $1', [id]);
      const delivery = await pool.query('SELECT * FROM delivery_statuses');
      const design = await pool.query('SELECT * FROM design_statuses');

      if (order.rowCount === 0) {
        throw new Error();
      }

      res.status(200).json({
        order: order.rows[0],
        delivery_statuses: delivery.rows,
        design_statuses: design.rows,
      });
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
        WHERE orders.id = $1
        GROUP BY orders.id
        `,
        [id],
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
  })
  .patch('/:id', async (req, res) => {
    try {
      const { id } = req.params;
      if (!id) throw new Error();
      const { status, delivery_status, design_status, design_error_message } = req.body;

      const order = await pool.query(
        'UPDATE orders SET status = $1, delivery_status = $2, design_status = $3, design_error_message = $4 WHERE id = $5',
        [status, delivery_status, design_status, design_error_message, id],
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
