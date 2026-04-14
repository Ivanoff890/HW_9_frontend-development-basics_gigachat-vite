Оптимизированное React-приложение (общения с GigaChat API)

## Демо

[https://ваш-проект.vercel.app]

(https://splendorous-donut-b1fc01.netlify.app/)

Локально чат работает с GigaChat API (подтверждено).

На Netlify API не работает из-за CORS и требований к сертификатам GigaChat.

Остальные требования выполнены.

http://localhost:5173/


 Стек

- React 18
- TypeScript
- Vite
- React Router v6
- GigaChat API

## команды
 npm install  Устанавливает все зависимости (пакеты), которые нужны для работы проекта

 npm run dev     Запуск в режиме разработки (development)

 npm run build   Сборка для продакшена 

 npm run preview Просмотр собранного проекта (Запускает локальный сервер, чтобы посмотреть собранный проект (как он будет выглядеть на сервере).)

## Запуск локально

1. Клонировать репозиторий

2. npm install

3. Создать .env с ключом  VITE_GIGACHAT_API_KEY

4. npm run dev


## Env

- VITE_GIGACHAT_API_KEY — ключ авторизации GigaChat