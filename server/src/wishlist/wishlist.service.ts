import { Injectable, NotFoundException } from '@nestjs/common';
import AddItemDto from './dto/add-item.dto';
import { InjectModel } from '@nestjs/sequelize';
import { Wishlist } from './wishlist.model';
import { UserService } from '../user/user.service';
import { IUserReq } from '../user/interfaces/user.interface';
import { Product } from '../product/product.model';
import * as Sentry from '@sentry/node';

@Injectable()
export class WishlistService {
  constructor(
    @InjectModel(Wishlist) private wishlistRepository: typeof Wishlist,
    private userService: UserService,
  ) {}

  async getWishlist(userReq: IUserReq) {
    try {
      const user = await this.userService.checkUserById(userReq.id);

      return await this.wishlistRepository.findAll({
        where: { user_id: user.id },
        include: { model: Product },
      });
    } catch (e: unknown) {
      Sentry.captureException(e);
      throw e;
    }
  }

  async addItemInWishlist(userReq: IUserReq, dto: AddItemDto) {
    try {
      const user = await this.userService.checkUserById(userReq.id);
      return await this.wishlistRepository.create({
        user_id: user.id,
        product_id: dto.product_id,
      });
    } catch (e: unknown) {
      Sentry.captureException(e);
      throw e;
    }
  }

  async deleteItemInWishlist(userReq: IUserReq, wishlist_id: number) {
    try {
      const user = await this.userService.checkUserById(userReq.id);
      const item = await this.wishlistRepository.findOne({
        where: { user_id: user.id, id: wishlist_id },
      });
      if (!item)
        throw new NotFoundException('Не удалось найти элемент в избранном');
      await item?.destroy();
      return item;
    } catch (e: unknown) {
      Sentry.captureException(e);
      throw e;
    }
  }
}
