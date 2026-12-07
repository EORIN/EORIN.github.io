<?php
$requestPath = parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH);
$requestPath = is_string($requestPath) ? $requestPath : '/';
$staticAssetPattern = '#^/(?:styles\.css|carousel\.js|img/[A-Za-z0-9._-]+)$#';

if (preg_match($staticAssetPattern, $requestPath) === 1 && is_file(__DIR__ . $requestPath)) {
    return false;
}

require __DIR__ . '/index.php';