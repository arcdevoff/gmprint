import express from 'express';
import pool from '../config/db.js';
import { verifyAccessToken } from '../utils/jwt.js';
import { v4 as uuidv4 } from 'uuid';
import { DateTime } from 'luxon';
import { addBusinessDays } from '../utils/addBusinessDays.js';
import { paymentCreateValidation } from '../validations/payment.js';
import validationError from '../utils/validationError.js';

const router = express.Router();

router.post('/', verifyAccessToken, paymentCreateValidation, validationError, async (req, res) => {
  try {
    let ordersPrice = 0;
    const { amount, paymentMethod, deliveryAddress, deliveryMethod, orders, deliveryPrice } =
      req.body;
    const ordersIds = orders.map((obj) => Number(obj.id));
    const created_at = DateTime.now().setZone('Europe/Moscow').toUnixInteger();

    if (deliveryMethod === 'courier') {
      if (!deliveryAddress) {
        return res.status(400).json({
          message: 'Выберите адрес доставки',
        });
      }
    }

    await pool.query('DELETE FROM payments WHERE orders = $1 AND user_id = $2', [
      ordersIds,
      req.user.id,
    ]);

    const ordersRows = await pool.query(
      'SELECT * FROM orders WHERE id = ANY($1::bigint[]) AND user_id = $2',
      [ordersIds, req.user.id],
    );

    ordersRows.rows.map((obj) => {
      ordersPrice += Number(obj.price);
    });

    if (ordersPrice !== amount) {
      throw new Error();
    }

    if (paymentMethod === 'yookassa') {
      const uuid = uuidv4();
      const idempotenceKey = uuidv4();
      const url = 'https://api.yookassa.ru/v3/payments';

      const auth = Buffer.from(
        process.env.YOOKASSA_SHOP_ID + ':' + process.env.YOOKASSA_SECRET_KEY,
      ).toString('base64');
      const data = {
        amount: {
          value: amount + deliveryPrice,
          currency: 'RUB',
        },
        capture: true,
        confirmation: {
          type: 'redirect',
          return_url: process.env.CLIENT_DOMAIN + '/user/orders',
        },
        metadata: {
          uuid,
        },
      };

      const requestOptions = {
        method: 'POST',
        headers: {
          Authorization: `Basic ${auth}`,
          'Idempotence-Key': idempotenceKey,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      };

      const response = await fetch(url, requestOptions);
      const json = await response.json();

      if (response.status !== 200 || !json.confirmation.confirmation_url) {
        throw new Error();
      }

      await pool.query(
        'INSERT INTO payments (user_id, amount, address, payment_method, orders, created_at, id, delivery_method) VALUES ($1, $2, $3, $4, $5, $6, $7, $8)',
        [
          req.user.id,
          amount + deliveryPrice,
          deliveryAddress,
          paymentMethod,
          ordersIds,
          created_at,
          uuid,
          deliveryMethod,
        ],
      );

      return res.status(200).json({
        redirect: json.confirmation.confirmation_url,
      });
    } else if (paymentMethod === 'pay_on_delivery' || paymentMethod === 'legal_entity') {
      let delivery_time = DateTime.now().setZone('Europe/Moscow').toUnixInteger();

      ordersRows.rows.map(async (obj) => {
        if (obj.params.expressOrder) {
          delivery_time = addBusinessDays(new Date(delivery_time * 1000), 1);
        } else {
          delivery_time = addBusinessDays(new Date(delivery_time * 1000), 3);
        }

        await pool.query(
          'UPDATE orders SET status = 1, delivery_time = $1, address = $2, pay_method = $3, delivery_method = $4 WHERE id = $5',
          [delivery_time, deliveryAddress, 'При получении', deliveryMethod, obj.id],
        );
      });

      return res.status(200).json({
        redirect: '/user/orders',
      });
    }
  } catch (error) {
    console.error(error);
    res.status(400).json({
      message: 'Ошибка при оплате',
    });
  }
});

router.post('/event', async (req, res) => {
  try {
    const body = req.body;

    if (body.event === 'payment.succeeded') {
      const uuid = body.object.metadata.uuid;
      const payment = await pool.query('SELECT * FROM payments WHERE id = $1', [uuid]);
      let delivery_time = DateTime.now().setZone('Europe/Moscow').toUnixInteger();

      if (payment.rowCount === 0) {
        throw new Error();
      }

      const { orders, address, delivery_method } = payment.rows[0];
      const ordersRows = await pool.query('SELECT * FROM orders WHERE id = ANY($1::bigint[])', [
        orders,
      ]);

      delivery_time = addBusinessDays(new Date(delivery_time * 1000), 3);

      ordersRows.rows.map(async (obj) => {
        if (obj.params.expressOrder) {
          delivery_time = addBusinessDays(new Date(delivery_time * 1000), 1);
        } else {
          delivery_time = addBusinessDays(new Date(delivery_time * 1000), 3);
        }

        await pool.query(
          'UPDATE orders SET status = 1, delivery_time = $1, address = $2, pay_method = $3, delivery_method = $4 WHERE id = $5',
          [delivery_time, address, 'ЮKassa', delivery_method, obj.id],
        );
      });

      await pool.query('DELETE FROM payments WHERE id = $1', [uuid]);
    }
  } catch (error) {
    res.sendStatus(400);
  }
});

export default router;
