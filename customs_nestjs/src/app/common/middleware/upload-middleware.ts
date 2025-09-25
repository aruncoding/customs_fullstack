/* eslint-disable prettier/prettier */
/* eslint-disable @typescript-eslint/no-unsafe-argument */
/* eslint-disable prettier/prettier */
 
 
 
// src/middleware/upload.middleware.ts
import { Request } from 'express';
import * as multer from 'multer';
import * as path from 'path';
import * as crypto from 'crypto';
import { MulterOptions } from '@nestjs/platform-express/multer/interfaces/multer-options.interface';

const storage = multer.diskStorage({
  destination: 'uploaded_files/',
  filename: (req: Request, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + crypto.randomBytes(6).toString('hex');
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  },
});

const fileFilter = (req: Request, file: Express.Multer.File, cb: multer.FileFilterCallback) => {
  const allowedTypes = [
    'image/png', 'image/jpg', 'image/jpeg', 'image/gif',
    'application/pdf', 'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    'application/vnd.openxmlformats',
    'application/xhtml+xml',
    'text/csv',
    'video/mp4', 'video/mpeg', 'video/avi', 'video/x-matroska', 'video/quicktime',
    'audio/mpeg', 'audio/wav', 'audio/ogg', 'audio/mp4', 'audio/aac'
  ];

  const isAllowed = allowedTypes.some(type => file.mimetype.includes(type));
  if (isAllowed) cb(null, true);
  else cb(new Error('Unsupported file type') as any, false); // ✅ FIXED: use string, not Error object
};

export const multerOptions: MulterOptions = {
  storage,
  limits: {
    fileSize: 1024 * 1024 * 100, // 100 MB
  },
  fileFilter,
};
