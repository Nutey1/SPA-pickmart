import {
  Body,
  Controller,
  Get,
  Inject,
  Param,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { CategoryService } from '../category/category.service';
import CreateCategoryDto from './dto/category-create.dto';
import { ApiBearerAuth, ApiQuery, ApiResponse, ApiTags } from '@nestjs/swagger';
import { ProductService } from '../product/product.service';
import { UserService } from '../user/user.service';
import BlockProductDto from './dto/block-roduct.dto';
import UnblockProductDto from './dto/unblock-product.dto';
import UserRoleDto from './dto/user-role.dto';
import { Roles } from '../auth/roles-auth.decorator';
import { RoleGuard } from '../auth/role.guard';
import UnblockUserDto from './dto/unblock-user.dto';
import BlockUserDto from './dto/block-user.dto';
import UserResponse from './dto/user.response';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@ApiTags('Дейсвтия администратора')
@Controller('admin')
export class AdminController {
  constructor(
    // @Inject() private adminService: AdminService,
    @Inject() private categoryService: CategoryService,
    @Inject() private productService: ProductService,
    @Inject() private userService: UserService,
  ) {}

  @Post('/create-category')
  @ApiBearerAuth('JWT-auth')
  @Roles('ADMIN')
  @UseGuards(JwtAuthGuard, RoleGuard)
  createCategory(@Body() dto: CreateCategoryDto) {
    return this.categoryService.createCategry(dto);
  }

  @Get('/user')
  @ApiBearerAuth('JWT-auth')
  @Roles('ADMIN')
  @UseGuards(JwtAuthGuard, RoleGuard)
  @ApiQuery({ name: 'email', required: false })
  @ApiResponse({
    status: 200,
    description: 'Запрос на получение всех пользователей',
    type: UserResponse,
  })
  getAllUsers(@Query('email') email?: string) {
    return this.userService.getAllUsers(email);
  }

  @Get('/user/:id')
  @ApiBearerAuth('JWT-auth')
  @Roles('ADMIN')
  @UseGuards(JwtAuthGuard, RoleGuard)
  @ApiResponse({
    status: 200,
    description: 'Запрос на получение пользователя по id',
    type: UserResponse,
  })
  getUser(@Param('id') id: number) {
    return this.userService.getUser(id);
  }

  @Post('/user/block')
  @ApiBearerAuth('JWT-auth')
  @Roles('ADMIN')
  @UseGuards(JwtAuthGuard, RoleGuard)
  @ApiResponse({
    status: 200,
    description: 'Запрос на блокировку пользователя',
    type: BlockUserDto,
  })
  blockUser(@Body() dto: BlockUserDto) {
    return this.userService.blockUser(dto);
  }

  @Post('/user/unblock')
  @ApiBearerAuth('JWT-auth')
  @Roles('ADMIN')
  @UseGuards(JwtAuthGuard, RoleGuard)
  @ApiResponse({
    status: 200,
    description: 'Запрос на разблокировку пользователя',
    type: UnblockUserDto,
  })
  unblockUser(@Body() dto: UnblockUserDto) {
    return this.userService.unblockUser(dto);
  }

  @Post('/product/block')
  @ApiBearerAuth('JWT-auth')
  @Roles('ADMIN')
  @UseGuards(JwtAuthGuard, RoleGuard)
  @ApiResponse({
    status: 200,
    description: 'Запрос на блокировку продукта',
    type: BlockProductDto,
  })
  blockProduct(@Body() dto: BlockProductDto) {
    return this.productService.blockProduct(dto);
  }

  @Post('/product/unblock')
  @ApiBearerAuth('JWT-auth')
  @Roles('ADMIN')
  @UseGuards(JwtAuthGuard, RoleGuard)
  @ApiResponse({
    status: 200,
    description: 'Запрос на разблокировку продукта',
    type: UnblockProductDto,
  })
  unblockProduct(@Body() dto: UnblockProductDto) {
    return this.productService.unblockProduct(dto);
  }

  @Post('/user/role')
  @ApiBearerAuth('JWT-auth')
  @Roles('ADMIN')
  @UseGuards(JwtAuthGuard, RoleGuard)
  @ApiResponse({
    status: 200,
    description: 'Запрос на смену роли пользователя',
    type: UserRoleDto,
  })
  setUserRole(@Body() dto: UserRoleDto) {
    return this.userService.setUserRoleByAdmin(dto);
  }
}
