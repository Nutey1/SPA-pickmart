import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import { WishlistService } from './wishlist.service';
import { ApiBearerAuth, ApiResponse, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import AddItemDto from './dto/add-item.dto';
import WishListResponseDto from './dto/wishlist.response.dto';
import DeleteItemDto from './dto/delete-item.dto';
import type { IRequestWithUser } from '../types/types';

@Controller('wishlist')
@ApiTags('Избранное')
export class WishlistController {
  constructor(private wishlistService: WishlistService) {}

  @Get()
  @ApiBearerAuth('JWT-auth')
  @UseGuards(JwtAuthGuard)
  @ApiResponse({
    status: 200,
    description: 'Получить список избранного',
    type: WishListResponseDto,
  })
  getWishlist(@Req() req: IRequestWithUser) {
    return this.wishlistService.getWishlist(req.user);
  }

  @Post()
  @ApiBearerAuth('JWT-auth')
  @UseGuards(JwtAuthGuard)
  @ApiResponse({
    status: 200,
    description: 'Добавить товар в избранное',
    type: AddItemDto,
  })
  addItemInWishlist(@Req() req: IRequestWithUser, @Body() dto: AddItemDto) {
    return this.wishlistService.addItemInWishlist(req.user, dto);
  }

  @Delete('/:id')
  @ApiBearerAuth('JWT-auth')
  @UseGuards(JwtAuthGuard)
  @ApiResponse({
    status: 200,
    description: 'Удалить товар из избранного',
    type: DeleteItemDto,
  })
  deleteItemInWishlist(@Req() req: IRequestWithUser, @Param('id') id: number) {
    return this.wishlistService.deleteItemInWishlist(req.user, id);
  }
}
