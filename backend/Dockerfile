FROM php:8.4-apache

# Install MySQL PDO extension so PHP can talk to MySQL
RUN docker-php-ext-install pdo pdo_mysql

# Enable Apache URL rewriting
RUN a2enmod rewrite

# Point Apache to the /public folder
ENV APACHE_DOCUMENT_ROOT /var/www/html/public
RUN sed -ri -e 's!/var/www/html!${APACHE_DOCUMENT_ROOT}!g' /etc/apache2/sites-available/*.conf
RUN sed -ri -e 's!/var/www/!${APACHE_DOCUMENT_ROOT}!g' /etc/apache2/apache2.conf /etc/apache2/conf-available/*.conf