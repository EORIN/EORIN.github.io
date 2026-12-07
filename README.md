# Сайт «Стиль жизни»

PHP-сайт без Composer, базы данных и обязательных сторонних библиотек. Текущие адреса разделов: `/`, `/about`, `/program`, `/living`, `/team`.

## Состав проекта

- `index.php` — front controller и разбор URL.
- `router.php` — router для локального PHP built-in server.
- `app/Controllers/` — обработчик страниц.
- `app/Models/HomePage.php` — контент, контакты и ссылки разделов.
- `app/Views/layout.php` — общий HTML-каркас, шапка и подвал.
- `app/Views/pages/home.php` — главная страница.
- `app/Views/pages/about.php` — страница «О центре».
- `app/Views/pages/program.php` — программа и методы.
- `app/Views/pages/living.php` — условия, распорядок и правила.
- `app/Views/pages/team.php` — команда и работа с родственниками.
- `app/Views/partials/` — повторяющиеся части внутренних страниц.
- `app/Views/404.php` — страница неизвестного маршрута.
- `styles.css`, `carousel.js`, `img/` — публичные ресурсы.
- `.htaccess` — ЧПУ и правила защиты для Apache.
- `deploy/nginx-site.conf.example` — пример виртуального хоста Nginx.
- `deploy/apache-vhost.conf.example` — пример Apache VirtualHost.

`app/Views/home.php` — старый неиспользуемый шаблон. Активные страницы находятся в `app/Views/pages/` и подключаются контроллером через общий `layout.php`.

## Требования

- PHP 8.0 или новее. Для production используйте PHP-FPM.
- Apache 2.4 с `mod_rewrite` и разрешённым `AllowOverride All`, либо Nginx с PHP-FPM.
- TLS-сертификат для production-домена.
- База данных и Composer-пакеты не требуются.

## Локальный запуск

Из папки проекта выполните:

```sh
php -S 127.0.0.1:8000 router.php
```

Проверьте главную и разделы: `http://127.0.0.1:8000/`, `/about`, `/program`, `/living`, `/team`.

Локальный PHP built-in server предназначен только для разработки: он не читает `.htaccess` и может напрямую выполнять существующие PHP-файлы. Не выставляйте его в интернет и не используйте как production-сервер. Для публичного доступа используйте настроенный Apache или Nginx из примеров ниже.

## Размещение на VPS

1. Скопируйте проект, сохранив структуру каталогов. В примерах корень проекта — `/var/www/stil-zhizni`.
2. Для Apache настройте `DocumentRoot` на корень проекта, включите `mod_rewrite` и разрешите `.htaccess` через `AllowOverride All`. Пример VirtualHost находится в `deploy/apache-vhost.conf.example`.
3. Для Nginx перенесите `deploy/nginx-site.conf.example` в конфигурацию сайта. Замените `example.com`, путь `root` и socket PHP-FPM на фактические значения сервера. Конфиг рассчитан на PHP-FPM 8.3; при другой версии измените путь socket.
4. Настройте DNS домена на VPS, подключите TLS-сертификат и включите перенаправление HTTP на HTTPS на уровне VPS.
5. Убедитесь, что PHP-FPM обрабатывает только `index.php`. Конфиги закрывают прямой доступ к `app/`, `deploy/`, dotfiles и другим PHP-файлам.
6. Оставьте файлы приложения доступными PHP-FPM только для чтения. Не выставляйте права `777`; сайту не требуется право записи в проект.
7. До переключения DNS проверьте конфигурацию веб-сервера (`apachectl configtest` или `nginx -t`) и перезагрузите его только после успешной проверки.

Корень проекта используется как document root в приведённых примерах. Не публикуйте `.git/`, `README.md` или конфиги `deploy/`; примеры закрывают их от HTTP-запросов.

## Проверка после установки

```sh
curl -I https://example.com/
curl -I https://example.com/about
curl -I https://example.com/program
curl -I https://example.com/living
curl -I https://example.com/team
curl -I https://example.com/styles.css
```

Все страницы и ресурсы должны отвечать `200`, неизвестный адрес — `404`. Старые адреса `/?page=about` и подобные перенаправляются на ЧПУ через `301`. Запросы к `/app/`, `/deploy/`, `/README.md` и `/router.php` должны быть запрещены.

## Перед передачей в production

- Проверьте адрес `mail@mail.ru`, добавьте подтверждённый телефон и адрес центра в `app/Models/HomePage.php`.
- Заполните только проверенные сведения о специалистах, условиях проживания, распорядке, правилах и форматах работы.
- Добавляйте статистику и отзывы только с подтверждением и необходимым согласием авторов.
- Убедитесь в праве публикации изображений в `img/`.
- Удалите или замените неподтверждённые формулировки и placeholders.
- Уточните у VPS-исполнителя домен, веб-сервер (Apache/Nginx), версию PHP-FPM, путь socket и процедуру выпуска TLS-сертификата.

`HomeController` выбирает отдельный шаблон из `app/Views/pages/` по разрешённому slug и подключает его через общий `layout.php`. Контент и структура страниц отделены от роутинга.