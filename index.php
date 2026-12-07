<?php
require __DIR__ . '/app/Controllers/HomeController.php';

$allowedPages = ['home', 'about', 'program', 'living', 'team'];
$requestPath = parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH);
$slug = trim(is_string($requestPath) ? $requestPath : '/', '/');

if (isset($_GET['path']) && is_string($_GET['path'])) {
    $slug = trim($_GET['path'], '/');
}

$legacyPage = $_GET['page'] ?? null;
if ($slug === '' && is_string($legacyPage) && in_array($legacyPage, $allowedPages, true)) {
    $legacyUrl = $legacyPage === 'home' ? '/' : '/' . $legacyPage;
    header('Location: ' . $legacyUrl, true, 301);
    exit;
}

$page = $slug === '' ? 'home' : $slug;
if (!in_array($page, $allowedPages, true)) {
    http_response_code(404);
    require __DIR__ . '/app/Views/404.php';
    exit;
}

$controller = new HomeController();
$controller->index($page);