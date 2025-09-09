import multer from 'multer';
import fs from 'fs';

import { generateRandomTexts } from '../utils/generateRandomTexts.js';

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    const path1 = generateRandomTexts(3);
    const path2 = generateRandomTexts(3);
    const path3 = generateRandomTexts(2);
    const path = `uploads/${path1}/${path2}/${path3}`;

    if (!fs.existsSync('uploads')) {
      fs.mkdirSync('uploads');
    }

    if (!fs.existsSync(`uploads/${path1}`)) {
      fs.mkdirSync(`uploads/${path1}`);
    }

    if (!fs.existsSync(`uploads/${path1}/${path2}`)) {
      fs.mkdirSync(`uploads/${path1}/${path2}`);
    }

    if (!fs.existsSync(`uploads/${path1}/${path2}/${path3}`)) {
      fs.mkdirSync(`uploads/${path1}/${path2}/${path3}`);
    }

    cb(null, path);
  },
  filename: function (req, file, cb) {
    let filetype = file.originalname.split('.');
    const fileUniqueName = Date.now() + '-' + Math.round(Math.random() * 1e9);

    filetype = filetype[filetype.length - 1];

    cb(null, `${fileUniqueName}.${filetype}`);
  },
});

export const upload = multer({
  storage: storage,
  limits: {
    fileSize: 5000000000,
  },
  fileFilter: (req, file, cb) => {
    let types = [
      'image/png',
      'image/jpeg',
      'image/webp',
      'application/pdf',
      'image/tiff',
      'application/zip',
      'application/gzip',
      'application/x-rar-compressed',
      'application/x-zip-compressed',
      'application/x-7z-compressed',
    ];

    if (!types.includes(file.mimetype)) {
      return cb(new Error('INVALID_FILE_TYPE'));
    }

    cb(null, true);
  },
});
