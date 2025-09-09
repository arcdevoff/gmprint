import { body } from 'express-validator';

export const updateProfileValidation = [
  body('name', 'Введите фамилию и имя').isLength({ min: 5 }),
  body('phone_number', 'Введите телефон').isLength({ min: 10 }),
];

export const updateUserAddressValidation = [
  body('person', 'Заполните все поля').notEmpty(),
  body('phone_number', 'Введите телефон').isLength({ min: 10 }),
  body('comment').optional().isString(),
];

export const addAddressValidation = [
  body(['address', 'person'], 'Заполните все поля').notEmpty(),
  body('phone_number', 'Введите телефон').isLength({ min: 10 }),
  body('comment').optional().isString(),
];
