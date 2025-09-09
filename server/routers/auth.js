import express from 'express';
import pool from '../config/db.js';
import { loginValidation, registerValidation } from '../validations/auth.js';
import validationErrors from '../utils/validationError.js';
import { generateHashPassword, checkPassword } from '../utils/password.js';
import mailTransporter from '../config/nodemailer.js';
import { generateToken } from '../utils/crypto.js';
import cookie from 'cookie';
import { getTokens, verifyRefreshToken } from '../utils/jwt.js';
import { DateTime } from 'luxon';

const router = express.Router();

router.post('/register', registerValidation, validationErrors, async (req, res) => {
  try {
    const { name, email, phone_number, password } = req.body;
    const existUser = await pool.query(
      'SELECT COUNT(*) FROM users WHERE email = $1 OR phone_number = $2',
      [email, phone_number],
    );

    if (existUser.rows[0].count > 0) {
      throw new Error();
    }

    const passwordHash = await generateHashPassword(password);
    const user = await pool.query(
      'INSERT INTO users (name, email, phone_number, password, role, status) VALUES($1, $2, $3, $4, $5, $6) RETURNING id',
      [name, email, phone_number, passwordHash, 'user', 0],
    );
    const { accessToken, refreshToken } = getTokens({ id: user.rows[0].id, role: 'user' });

    const email_verification_token = generateToken(32);
    const created_at = DateTime.now().setZone('Europe/Moscow').toUnixInteger();
    await pool.query(
      'INSERT INTO email_verification_tokens (user_id, token, created_at) VALUES ($1, $2, $3)',
      [user.rows[0].id, email_verification_token, created_at],
    );

    const mailSubject = `Подтвердите регистрацию на сайте - ${process.env.SITENAME}`;
    const mailOptions = {
      from: mailSubject + `<${process.env.NOREPLY_EMAIL}>`,
      to: email,
      subject: mailSubject,
      text: `Здравствуйте.\r\nДля завершения регистрации на ${process.env.SITENAME} перейдите по ссылке: ${process.env.CLIENT_DOMAIN}/user/confirm?token=${email_verification_token}`,
    };

    mailTransporter.sendMail(mailOptions, function (error, info) {
      if (error) {
        console.log(error);
      } else {
        console.log('Письмо успешно отправлено: ' + info.response);
      }
    });

    res
      .status(200)
      .setHeader(
        'Set-Cookie',
        cookie.serialize('refreshToken', refreshToken, {
          httpOnly: true,
          maxAge: process.env.REFRESH_TOKEN_AGE,
          path: '/',
        }),
      )
      .json({
        accessToken,
      });
  } catch (error) {
    console.warn(error);
    res.status(500).json({
      message: 'Ошибка при регистрации',
    });
  }
});

router.post('/login', loginValidation, validationErrors, async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await pool.query('SELECT * FROM users WHERE email = $1', [email]);

    if (!user.rows || !(await checkPassword({ password, hashedPassword: user.rows[0].password }))) {
      throw new Error();
    }

    const { accessToken, refreshToken } = getTokens({
      id: user.rows[0].id,
      role: user.rows[0].role,
    });

    res
      .status(200)
      .setHeader(
        'Set-Cookie',
        cookie.serialize('refreshToken', refreshToken, {
          httpOnly: true,
          maxAge: process.env.REFRESH_TOKEN_AGE,
          path: '/',
        }),
      )
      .json({
        accessToken,
      });
  } catch (error) {
    console.warn(error);
    res.status(400).json({
      message: 'Ошибка при входе',
    });
  }
});

router.post('/logout', async (req, res) => {
  try {
    res
      .setHeader(
        'Set-Cookie',
        cookie.serialize('refreshToken', '', {
          httpOnly: true,
          maxAge: 0,
          path: '/',
        }),
      )
      .sendStatus(200);
  } catch (error) {
    console.warn(error);
    res.sendStatus(400);
  }
});

router.get('/refresh', verifyRefreshToken, async (req, res) => {
  try {
    const { accessToken } = getTokens(req.user);
    res.status(200).json({ accessToken });
  } catch (error) {
    console.warn(error);
    res.sendStatus(401);
  }
});

export default router;
