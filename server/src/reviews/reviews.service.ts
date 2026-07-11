import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Reviews } from './reviews.model';
import { IUserReq } from '../user/interfaces/user.interface';
import ReviewCreateDto from './dto/reviews-create.dto';
import { Product } from '../product/product.model';
import { User } from '../user/user.model';
import * as Sentry from '@sentry/node';

@Injectable()
export class ReviewsService {
  constructor(
    @InjectModel(Reviews) private reviewRepository: typeof Reviews,
    @InjectModel(Product) private productRepostiry: typeof Product,
  ) {}

  async getReviewsByProduct(product_id: number) {
    try {
      return await this.reviewRepository.findAll({
        where: { product_id },
        include: [
          {
            model: User,
            required: true,
            attributes: { exclude: ['password'] },
          },
        ],
      });
    } catch (e: unknown) {
      Sentry.captureException(e);
      throw e;
    }
  }

  async reviewProduct(
    userReq: IUserReq,
    product_id: number,
    dto: ReviewCreateDto,
  ) {
    try {
      const product = await this.productRepostiry.findByPk(product_id);
      if (!product) throw new NotFoundException('Товар не найден');
      return await this.reviewRepository.create(
        { user_id: userReq.id, product_id: product_id, ...dto },
        { include: [{ model: User }] },
      );
    } catch (e: unknown) {
      Sentry.captureException(e);
      throw e;
    }
  }

  async updateReview(
    userReq: IUserReq,
    review_id: number,
    dto: ReviewCreateDto,
  ) {
    try {
      const review = await this.reviewRepository.findOne({
        where: { user_id: userReq.id, id: review_id },
      });
      if (!review) throw new NotFoundException('Отзыва не найдено');
      await review.update(dto);
      return await this.reviewRepository.findByPk(review.id, {
        include: [{ model: User }],
      });
    } catch (e: unknown) {
      Sentry.captureException(e);
      throw e;
    }
  }

  async deleteReviewById(userReq: IUserReq, review_id: number) {
    try {
      const review = await this.reviewRepository.findOne({
        where: { user_id: userReq.id, id: review_id },
        include: [{ model: User }],
      });
      if (!review) throw new NotFoundException('Отзыва не найдено');
      await review.destroy();
      return review;
    } catch (e: unknown) {
      Sentry.captureException(e);
      throw e;
    }
  }
}
