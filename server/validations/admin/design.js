import { body } from 'express-validator';

export const createDesignStatusValidation = [
  body('name', 'Заполните все поля').notEmpty(),
  body('status', 'Заполните все поля').isBoolean(),
];

export const updateDesignStatusValidation = [
  body('name', 'Заполните все поля').notEmpty(),
  body('status', 'Заполните все поля').isBoolean(),
];
