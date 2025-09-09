import express from 'express';
import {
  updateDesignStatusValidation,
  createDesignStatusValidation,
} from '../../validations/admin/design.js';
import validationError from '../../utils/validationError.js';
import pool from '../../config/db.js';
import fs from 'fs';

const router = express.Router();

router
  .get('/statuses', async (req, res) => {
    try {
      const statuses = await pool.query('SELECT * FROM design_statuses');
      res.status(200).json({
        result: statuses.rows,
      });
    } catch (error) {
      console.error(error);
      res.sendStatus(500);
    }
  })
  .post('/statuses', createDesignStatusValidation, validationError, async (req, res) => {
    try {
      const { name, status } = req.body;
      await pool.query('INSERT INTO design_statuses (name, status) VALUES ($1, $2)', [
        name,
        status,
      ]);
      res.status(200).json({
        message: 'Успешно!',
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({
        message: 'Ошибка',
      });
    }
  });

router
  .get('/statuses/:id', async (req, res) => {
    try {
      const { id } = req.params;
      if (!id) throw new Error();
      const status = await pool.query('SELECT * FROM design_statuses WHERE id = $1', [id]);

      if (status.rowCount === 0) {
        throw new Error();
      }

      res.status(200).json({
        ...status.rows[0],
      });
    } catch (error) {
      console.error(error);
      res.status(400).json({
        message: 'Ошибка',
      });
    }
  })
  .patch('/statuses/:id', updateDesignStatusValidation, validationError, async (req, res) => {
    try {
      const { id } = req.params;
      const { name, status } = req.body;
      if (!id) throw new Error();

      const update = await pool.query(
        'UPDATE design_statuses SET name = $1, status = $2 WHERE id = $3',
        [name, status, id],
      );

      if (update.rowCount === 0) {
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
  })
  .delete('/statuses/:id', async (req, res) => {
    try {
      const { id } = req.params;
      if (!id) throw new Error();
      const domain = process.env.DOMAIN;
      const status = await pool.query('SELECT * FROM design_statuses WHERE id = $1', [id]);

      if (status.rowCount === 0) {
        throw new Error();
      }

      const orderRows = await pool.query(
        `
        SELECT orders.*, jsonb_agg(jsonb_build_object('id', designs.id, 'url', designs.url) ORDER BY designs.id ASC) AS designs
        FROM orders
        LEFT JOIN designs ON orders.id = designs.order_id
        WHERE orders.design_status = $1
        GROUP BY orders.id
        `,
        [id],
      );

      if (orderRows.rowCount > 0) {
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

        await pool.query('DELETE FROM orders WHERE design_status = $1', [id]);
      }

      await pool.query('DELETE FROM design_statuses WHERE id = $1', [id]);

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
