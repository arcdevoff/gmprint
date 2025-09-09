import express, { json } from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import helmet from 'helmet';
import dotenv from 'dotenv';
import {
  AuthRouter,
  DesignRouter,
  OrderRouter,
  PaymentRouter,
  SettingsRouter,
  UserRouter,
} from './routers/index.js';
import {
  AdminSettingsRouter,
  AdminUserRouter,
  AdminDeliveryRouter,
  AdminDesignRouter,
  AdminOrderRouter,
} from './routers/admin/index.js';
import { verifyAccessToken, verifyAdmin } from './utils/jwt.js';

const app = express();
app.use('/uploads', express.static('uploads'));
app.use(json());
app.use(cookieParser());
app.use(helmet());
app.use(
  cors({
    origin: true,
    credentials: true,
  }),
);
dotenv.config();

app.use('/orders', verifyAccessToken, OrderRouter);
app.use('/design', verifyAccessToken, DesignRouter);
app.use('/settings', SettingsRouter);
app.use('/auth', AuthRouter);
app.use('/user', verifyAccessToken, UserRouter);
app.use('/payment', PaymentRouter);

// Admin
app.use('/admin/users', verifyAdmin, AdminUserRouter);
app.use('/admin/settings', verifyAdmin, AdminSettingsRouter);
app.use('/admin/delivery', verifyAdmin, AdminDeliveryRouter);
app.use('/admin/design', verifyAdmin, AdminDesignRouter);
app.use('/admin/orders', verifyAdmin, AdminOrderRouter);

app.listen(5000, (err) => {
  if (err) {
    return console.error('Server error: ', err);
  }

  console.log('Server OK');
});
