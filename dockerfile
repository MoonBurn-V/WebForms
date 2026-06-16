# === Этап 1: Сборка приложения ===
FROM node:20-alpine AS build

WORKDIR /app

# Копируем файлы зависимостей
COPY package*.json ./

# Устанавливаем зависимости
RUN npm ci

# Копируем оставшиеся файлы проекта
COPY . .

# Собираем статику для продакшена (результат будет в папке /app/dist)
RUN npm run build

# === Этап 2: Раздача статики через Nginx ===
FROM nginx:stable-alpine

# Копируем собранный фронтенд из предыдущего этапа в папку Nginx
COPY --from=build /app/dist /usr/share/nginx/html

# Копируем кастомный конфиг для корректной работы React Router
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]