import { body } from 'express-validator';

export const loginValidation = [
  body('email', 'Невалидный адрес эл. почты').isEmail(),
  body('password', 'Введите пароль').isLength({ min: 6 }),
];

export const registerValidation = [
  body('email', 'Невалидный адрес эл. почты').isEmail(),
  body('name', 'Введите фамилию и имя').isLength({ min: 5 }),
  body('password', 'Введите пароль').isLength({ min: 6 }),
  body('phone_number', 'Введите телефон').isLength({ min: 10 }),
];
