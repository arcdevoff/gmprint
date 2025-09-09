import express from 'express';
import { uploadValidation } from '../validations/upload.js';
import { upload } from '../config/multer.js';
import { uploadDesignValidation } from '../validations/design.js';
import validationError from '../utils/validationError.js';
import pool from '../config/db.js';
import fs from 'fs';
import { DateTime } from 'luxon';

const router = express.Router();

router.post(
  '/upload',
  upload.single('design'),
  uploadDesignValidation,
  validationError,
  uploadValidation,
  async (req, res) => {
    try {
      const { order_id } = req.body;
      let url;

      if (req.body.url) {
        url = req.body.url;
      } else {
        url = process.env.DOMAIN + '/' + req.file.destination + '/' + req.file.filename;
      }

      const created_at = DateTime.now().setZone('Europe/Moscow').toUnixInteger();
      const design = await pool.query(
        'INSERT INTO designs (url, order_id, created_at) VALUES ($1, $2, $3) RETURNING id, url;',
        [url, order_id, created_at],
      );

      if (design.rowCount === 0) {
        throw new Error();
      }

      res.status(200).json({
        ...design.rows[0],
      });
    } catch (error) {
      res.status(400).json({
        message: 'Ошибка при загрузке макета',
      });
    }
  },
);

router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    if (!id) throw new Error();

    const domain = process.env.DOMAIN;
    const design = await pool.query(
      `
      SELECT designs.url, orders.user_id
      FROM designs
      JOIN orders ON designs.order_id = orders.id
      WHERE designs.id = $1;
      `,
      [id],
    );

    if (design.rowCount === 0 || Number(req.user.id) !== design.rows[0].user_id) {
      throw new Error();
    }

    if (design.rows[0].url.includes(domain)) {
      const modifiedUrl = design.rows[0].url.replace(domain + '/', '');
      fs.unlinkSync(modifiedUrl);
    }

    await pool.query('DELETE FROM designs WHERE id = $1', [id]);

    res.sendStatus(200);
  } catch (error) {
    console.error(error);
    res.status(400).json({
      message: 'Ошибка',
    });
  }
});

export default router;
