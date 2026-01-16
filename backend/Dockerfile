FROM php:8.2-cli

# System dependencies
RUN apt-get update && apt-get install -y \
    libxml2-dev \
    zip unzip git curl \
    && docker-php-ext-install xml pdo pdo_mysql

WORKDIR /app

# Install composer
RUN curl -sS https://getcomposer.org/installer | php -- --install-dir=/usr/local/bin --filename=composer

# Copy entire app first
COPY . .

# Install dependencies with superuser permission
RUN COMPOSER_ALLOW_SUPERUSER=1 composer install --no-interaction

EXPOSE 8000

CMD ["php", "artisan", "serve", "--host=0.0.0.0", "--port=8000"]
