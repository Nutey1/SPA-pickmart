import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  Req,
  UseGuards,
} from '@nestjs/common';
import { ReviewsService } from './reviews.service';
import ReviewCreateDto from './dto/reviews-create.dto';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { Roles } from '../auth/roles-auth.decorator';
import { RoleGuard } from '../auth/role.guard';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import type { IRequestWithUser } from '../types/types';

@ApiTags('Дейсвтия с отзывами')
@Controller('reviews')
export class ReviewsController {
  constructor(private reviewsService: ReviewsService) {}

  // Посмотреть отзывы по ид продукта
  @Get('/:product_id')
  getReviewsByProduct(@Param('product_id') id: number) {
    return this.reviewsService.getReviewsByProduct(id);
  }

  // Оставить отзыв по ид продукта
  @Post('/:product_id')
  @ApiBearerAuth('JWT-auth')
  @Roles('USER', 'SELLER', 'ADMIN')
  @UseGuards(JwtAuthGuard, RoleGuard)
  reviewProduct(
    @Req() req: IRequestWithUser,
    @Param('product_id') id: number,
    @Body() dto: ReviewCreateDto,
  ) {
    return this.reviewsService.reviewProduct(req.user, id, dto);
  }

  // Отредактировать отзыв по ид отзыва
  @Put('/:review_id')
  @ApiBearerAuth('JWT-auth')
  @Roles('SELLER', 'ADMIN')
  @UseGuards(JwtAuthGuard, RoleGuard)
  updateReview(
    @Req() req: IRequestWithUser,
    @Param('review_id') id: number,
    @Body() dto: ReviewCreateDto,
  ) {
    return this.reviewsService.updateReview(req.user, id, dto);
  }

  // Удалить отзыв по ид отзыва
  @Delete('/:review_id')
  @ApiBearerAuth('JWT-auth')
  @UseGuards(JwtAuthGuard)
  deleteReviewById(
    @Req() req: IRequestWithUser,
    @Param('review_id') id: number,
  ) {
    return this.reviewsService.deleteReviewById(req.user, id);
  }
}
