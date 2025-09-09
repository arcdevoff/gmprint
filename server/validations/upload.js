import multer from 'multer';

export const uploadValidation = (err, req, res, next) => {
  console.log(err);
  if (err instanceof multer.MulterError) {
    return res.status(400).json({ message: 'Ошибка загрузки файла' });
  } else if (err.message === 'INVALID_FILE_TYPE') {
    return res.status(400).json({ message: 'Недопустимый тип файла' });
  }

  next();
};
