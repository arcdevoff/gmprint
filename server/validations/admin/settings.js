import { body } from 'express-validator';

export const updateSettingsValidation = [
  body(
    ['sitename', 'phone_number', 'schedule', 'whatsapp', 'address'],
    'Заполните все поля',
  ).notEmpty(),
];
