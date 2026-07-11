# Пет проект онлайн маркетплейс - Pickmart

### Посмотреть проект
- Перед тем как смотреть прочтите: т.к. хостинг Render для бекенда бесплатный, из-за бесплатного тарифа он через 15 минут неактива отключает бекенд, скорее щас он будет выключен, так как сайтом не часто пользуются,
  откройте список продуктов и подождите пока Render запустить бекенд, чтобы все данные нормально отобразились
- Сайт https://pickmart-client.vercel.app/
- Swagger документация: https://pickmart-xvkd.onrender.com/api/docs#/
- ER-диаграмма(pgAdmin): ![Фото хостинг](https://i.ibb.co/yFYQPBnC/image.png) 

### Стек технологий: PostgreSQL + Nest.js + React + Node.js

#### Frontend стек:
- Стейт-менеджер: Zustand
- Серверный стейт: React Query
- HTTP-клиент: Axios
- WS-клиент: Socket.IO
- Безопасность: Cookie(refresh токены), jwt(access токены)
- UI: Mantine UI, Phosphor Icon
- Валидация: Zod, react-hook-form  
- Логирование: Sentry
- Тестирование: Vitest
- Архитектура: FSD

#### Backend стек:
- Документация: Swagger
- ORM: Sequelize
- SMTP: Через API Resend(т.к. хостинг Render блокирует все smtp порты)
- Валидация: Class-validator
- WS-клиент: Socket.IO
- Кеширование: Стандарный nest cache manager
- Логирование: Sentry
- Хеширование: Bcrypt
- Картинки товара теперь храняться на серивесе Cloudinare

#### DevOps:
- CI: Github actions
- CD: Render для бекенда сам мониторит репозиторий, аналогично с Vercel
- Развертывание: Docker

### Функционал
- CRUD товаров, избранного и заказов
- Полный для админа
- Refresh токены для запросов Access токенов по http only cookie
- Access токены для всех http запросов, кроме управление сессий других устройств
- Онлайн чат клиента с продавцом(по WS соединению)
- Онлайн оплата через YooKassa
- Логирование всех ошибок юзеров в Sentry
- Хранение картинок товара перенёс на сервис Cloudinare