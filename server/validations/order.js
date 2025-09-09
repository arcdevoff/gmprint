import { body, param } from 'express-validator';

export const createOrderValidation = [
  body('count').notEmpty(),
  body('calc').notEmpty(),
  body('params').notEmpty(),
];

export const changeDesignCommentValidation = [
  body('comment').optional().isString(),
  param('id').notEmpty(),
];

export const updateOrderValidation = [param('id').notEmpty(), body('params').notEmpty()];
