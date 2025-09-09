import { body } from 'express-validator';

export const updateUserValidation = [
  body(['name', 'phone_number', 'role'], 'Заполните все поля').notEmpty(),
  body('email', 'Невалидный адрес эл. почты').isEmail(),
];
