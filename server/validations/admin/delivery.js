import { body } from 'express-validator';

export const createDeliveryStatusValidation = [body('name', 'Заполните все поля').notEmpty()];
export const updateDeliveryStatusxValidation = [body('name', 'Заполните все поля').notEmpty()];
