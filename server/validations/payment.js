import { body } from 'express-validator';

export const paymentCreateValidation = [
  body(['amount', 'orders', 'deliveryMethod', 'paymentMethod', 'deliveryPrice']).notEmpty(),
];
