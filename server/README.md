<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

[circleci-image]: https://img.shields.io/circleci/build/github/nestjs/nest/master?token=abc123def456
[circleci-url]: https://circleci.com/gh/nestjs/nest

  <p align="center">A progressive <a href="http://nodejs.org" target="_blank">Node.js</a> framework for building efficient and scalable server-side applications.</p>
    <p align="center">
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/v/@nestjs/core.svg" alt="NPM Version" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/l/@nestjs/core.svg" alt="Package License" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/dm/@nestjs/common.svg" alt="NPM Downloads" /></a>
<a href="https://circleci.com/gh/nestjs/nest" target="_blank"><img src="https://img.shields.io/circleci/build/github/nestjs/nest/master" alt="CircleCI" /></a>
<a href="https://discord.gg/G7Qnnhy" target="_blank"><img src="https://img.shields.io/badge/discord-online-brightgreen.svg" alt="Discord"/></a>
<a href="https://opencollective.com/nest#backer" target="_blank"><img src="https://opencollective.com/nest/backers/badge.svg" alt="Backers on Open Collective" /></a>
<a href="https://opencollective.com/nest#sponsor" target="_blank"><img src="https://opencollective.com/nest/sponsors/badge.svg" alt="Sponsors on Open Collective" /></a>
  <a href="https://paypal.me/kamilmysliwiec" target="_blank"><img src="https://img.shields.io/badge/Donate-PayPal-ff3f59.svg" alt="Donate us"/></a>
    <a href="https://opencollective.com/nest#sponsor"  target="_blank"><img src="https://img.shields.io/badge/Support%20us-Open%20Collective-41B883.svg" alt="Support us"></a>
  <a href="https://twitter.com/nestframework" target="_blank"><img src="https://img.shields.io/twitter/follow/nestframework.svg?style=social&label=Follow" alt="Follow us on Twitter"></a>
</p>
  <!--[![Backers on Open Collective](https://opencollective.com/nest/backers/badge.svg)](https://opencollective.com/nest#backer)
  [![Sponsors on Open Collective](https://opencollective.com/nest/sponsors/badge.svg)](https://opencollective.com/nest#sponsor)-->

## Description

[Nest](https://github.com/nestjs/nest) framework TypeScript starter repository.

## Project setup

```bash
$ pnpm install
```

## Compile and run the project

```bash
# development
$ pnpm run start

# watch mode
$ pnpm run start:dev

# production mode
$ pnpm run start:prod
```

## Run tests

```bash
# unit tests
$ pnpm run test

# e2e tests
$ pnpm run test:e2e

# test coverage
$ pnpm run test:cov
```

## Deployment

When you're ready to deploy your NestJS application to production, there are some key steps you can take to ensure it runs as efficiently as possible. Check out the [deployment documentation](https://docs.nestjs.com/deployment) for more information.

If you are looking for a cloud-based platform to deploy your NestJS application, check out [Mau](https://mau.nestjs.com), our official platform for deploying NestJS applications on AWS. Mau makes deployment straightforward and fast, requiring just a few simple steps:

```bash
$ pnpm install -g @nestjs/mau
$ mau deploy
```

With Mau, you can deploy your application in just a few clicks, allowing you to focus on building features rather than managing infrastructure.

## Resources

Check out a few resources that may come in handy when working with NestJS:

- Visit the [NestJS Documentation](https://docs.nestjs.com) to learn more about the framework.
- For questions and support, please visit our [Discord channel](https://discord.gg/G7Qnnhy).
- To dive deeper and get more hands-on experience, check out our official video [courses](https://courses.nestjs.com/).
- Deploy your application to AWS with the help of [NestJS Mau](https://mau.nestjs.com) in just a few clicks.
- Visualize your application graph and interact with the NestJS application in real-time using [NestJS Devtools](https://devtools.nestjs.com).
- Need help with your project (part-time to full-time)? Check out our official [enterprise support](https://enterprise.nestjs.com).
- To stay in the loop and get updates, follow us on [X](https://x.com/nestframework) and [LinkedIn](https://linkedin.com/company/nestjs).
- Looking for a job, or have a job to offer? Check out our official [Jobs board](https://jobs.nestjs.com).

## Support

Nest is an MIT-licensed open source project. It can grow thanks to the sponsors and support by the amazing backers. If you'd like to join them, please [read more here](https://docs.nestjs.com/support).

## Stay in touch

- Author - [Kamil Myśliwiec](https://twitter.com/kammysliwiec)
- Website - [https://nestjs.com](https://nestjs.com/)
- Twitter - [@nestframework](https://twitter.com/nestframework)

## License

Nest is [MIT licensed](https://github.com/nestjs/nest/blob/master/LICENSE).

## Pickmart API Documentation

## Базовый URL

https://test-api-marketplace.cloudpub.ru/api

## Аутентификация

Все защищённые эндпоинты требуют JWT токен в заголовке:
Authorization: Bearer <jwt_token>

# Действия пользователя

## Регистрация(запрос подтверждения на почту)

POST /user/register
{
  "email": "fokkys2000@mail.ru",
  "password": "qwerty123"
}

## Регистрация(подтверждение кода с почты)

GET /user/register/{link}

## Авторизация

POST /user/login
{
  "email": "fokkys2000@mail.ru",
  "password": "qwerty123"
}

## Обновление пароля(запрос подтверждения на почту)

POST /user/password-update
{
  "email": "fokkys2000@mail.ru"
}

## Обновление пароля(подтверждения кода с почты)

GET /user/password-update/{link}

## Изменить статус пользователя на статус продавца

POST /user/set-seller

# Действия с товарами

## Получить список товаров

GET /prudct?page=1&limit=5&sort=price_desc&min=100&max=5000&search=кру

## Создать товар

POST /product
{
  "title": "Смартфон Xiaomi Redmi Note 14 256 ГБ черный",
  "description": "Xiaomi Redmi Note 14 – это стильный смартфон с    большим экраном и высоким разрешением. Устройство оснащено ярким и четким AMOLED дисплеем с диагональю 6.67 дюйма и разрешением 2400x1080 пикселей, который обеспечивает отличное качество изображения и комфортное использование.",
  "price": "17 199",
  "image": "string"
}

## Получить данные товара

GET /product/{id}
{
  "id": 3,
  "title": "Кружка",
  "description": "Хорошая кружка",
  "price": 700,
  "image": "2de13d64-ecdf-43c8-8552-22dedebca50e.jpg",
  "status": "active",
  "blockReason": null,
  "user_id": 4,
  "createdAt": "2026-03-25T16:27:51.330Z",
  "updatedAt": "2026-03-25T16:27:51.330Z"
}

## Изменить данные товара

PUT /product/{id}
{
  "title": "Смартфон Xiaomi Redmi Note 14 256 ГБ черный",
  "description": "Xiaomi Redmi Note 14 – это стильный смартфон с большим экраном и высоким разрешением. Устройство оснащено ярким и четким AMOLED дисплеем с диагональю 6.67 дюйма и разрешением 2400x1080 пикселей, который обеспечивает отличное качество изображения и комфортное использование.",
  "price": "17 199",
  "image": "string"
}

## Скрыть товар(на удалении статус, никогда польностью с БД не будем удалять)

DELETE /product/{id}

# Действия с заказами

## Получить данные текущего заказа(образно корзина - состояние pending)

GET /order

## Добавить продукт в заказ

POST /order
{
  product_id: 1
  quantity: 5
}

## Убрать продукт из заказа

DELETE /order/{id}

## Получить ссылку на оплату текущего заказа

GET /order/payment

## Получить все статусы заказов авторизованного пользователя

GET /order/history

## Получить всю информацию у конкретного заказа авторизованного пользователя

GET /order/history{id}

# Вебхук для YooMoney

## Ответ системы на оплату заказа

POST /payment/notifiactions

# Действия администратора

## Создать категорию

POST /admin/create-category

## Получить пользователя по совпадению с email

GET /admin/user?email=fokkys

## Получить данные пользователя по id

GET /admin/user/{id}

## Заблокировать пользователя

POST /admin/user/block

## Разблокировать пользователя

POST /admin/unblock

## Заблокировать товар

POST /admin/product/block

## Разблокировать товар

POST /admin/product/unblock

## Изменить роль пользователю

POST /admin/user/role

# Избранное

## Получить текущие избранные

GET /wishlist

## Добавить товар в избранное

POST /wishlist
{
  product_id: 1
}

## Убрать товар из избранного

DELETE /wishlist/{id}

# Отзывы

## Посмотреть все отзывы продука

GET /reviews/{product_id}

## Создать отзыв

POST /reviews/{product_id}
{
  "review": "Всё понравилось",
  "rate": 5
}

## Изменить отзыв

PUT /reviews/{reviews_id}
{
  "review": "Всё понравилось, кроме...",
  "rate": 4
}

## Удалить отзыв

DELETE /reviews/{reviews_id}

# Действия продавца

## Получить все продукты продавца

GET /seller/product

## Создать продукт

POST /seller/product
{
  "title": "Смартфон Xiaomi Redmi Note 14 256 ГБ черный",
  "description": "Xiaomi Redmi Note 14 – это стильный смартфон с большим экраном и высоким разрешением. Устройство оснащено ярким и четким AMOLED дисплеем с диагональю 6.67 дюйма и разрешением 2400x1080 пикселей, который обеспечивает отличное качество изображения и комфортное использование.",
  "price": "17 199",
  "image": "string"
}

## Получить данные конкретного продукта продавца

GET /seller/product/{product_id}

## Изменить данные конкретного продукта продавца

PUT /seller/product/{product_id}
{
  "title": "Смартфон Xiaomi Redmi Note 14 256 ГБ черный",
  "description": "Xiaomi Redmi Note 14 – это стильный смартфон с большим экраном и высоким разрешением. Устройство оснащено ярким и четким AMOLED дисплеем с диагональю 6.67 дюйма и разрешением 2400x1080 пикселей, который обеспечивает отличное качество изображения и комфортное использование.",
  "price": "17 199",
  "image": "string"
}

## Удалить продукт продавца(статус freeze)

DELETE /seller/product/{product_id}

## Посмотреть заказы от пользователей продавцу

GET /seller/order

## Посмотреть конкретный заказ пользователя у продавца

GET /seller/order/{order_id}

## Изменить статус заказа(delivered | transit)

PUT /seller/order/{order_id}
{
  "status": "delivered"
}




