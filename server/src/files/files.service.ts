import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import * as fs from 'fs';
import * as path from 'path';
import { v2 as cloudinary } from 'cloudinary';

@Injectable()
export class FilesService {

  constructor(){
    cloudinary.config({
      cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
      api_key: process.env.CLOUDINARY_API_KEY,
      api_secret: process.env.CLOUDINARY_API_SECRET,
    })
  }

  async createFile(file: Express.Multer.File): Promise<string> {
    try {
      const uuid = await import('uuid');
      const fileName = uuid.v4() + '.jpg';

      const result = await cloudinary.uploader.upload(
        `data:${file.mimetype};base64,${file.buffer.toString('base64')}`,
        {
          folder: 'pickmart/uploads',
          public_id: fileName,
          resource_type: 'auto'
        }
      )

      return result.secure_url
    } catch (e: unknown) {
      throw new HttpException(
        `Произошла загрузки файла ${e instanceof Error && e.message}`,
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async deleteFile(fileName: string): Promise<void> {
    try {

      const publickId = fileName.replace('.jpg', '')

      const result = await cloudinary.uploader.destroy(`pickmart/uploads/${publickId}`)

      if(result.result == 'not found'){
        throw new HttpException('Файл не найден', HttpStatus.NOT_FOUND)
      }

    } catch (e: unknown) {
      throw new HttpException(
        `Произошла ошибка при удалении ${e instanceof Error && e.message}`,
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
}
