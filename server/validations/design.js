import { body } from 'express-validator';

export const uploadDesignValidation = [
  body('order_id').notEmpty(),
  body('url', 'Вставьте ссылку на макет').optional().isURL(),
];
