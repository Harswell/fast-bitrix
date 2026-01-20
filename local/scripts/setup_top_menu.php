<?php
/**
 * Скрипт создания меню типа "top" с пунктами из оригинальной верстки
 * Запуск: php -f local/scripts/setup_top_menu.php
 */
$_SERVER["DOCUMENT_ROOT"] = realpath(__DIR__ . "/../..");
if (php_sapi_name() === "cli") {
    $_SERVER["SERVER_NAME"] = "localhost";
    $_SERVER["HTTP_HOST"] = "localhost";
    $_SERVER["REQUEST_METHOD"] = "CLI";
    $_SERVER["REMOTE_ADDR"] = "127.0.0.1";
    $_SERVER["SITE_ID"] = "s1";
    define("SITE_ID", "s1");
}
define("NO_KEEP_STATISTIC", true);
define("NOT_CHECK_PERMISSIONS", true);
define("BX_DISPLAY_ERRORS", true);
error_reporting(E_ALL);
ini_set('display_errors', 1);

require $_SERVER["DOCUMENT_ROOT"] . "/bitrix/modules/main/include/prolog_before.php";
echo "PROLOG_OK\n";

// Пункты меню согласно оригинальной верстке
$menuItems = [
    [
        "TEXT" => "Каталог",
        "LINK" => "/catalog/",
        "SORT" => 100,
    ],
    [
        "TEXT" => "Услуги",
        "LINK" => "/services/",
        "SORT" => 200,
    ],
    [
        "TEXT" => "Новинки",
        "LINK" => "/catalog/?filter=new",
        "SORT" => 300,
    ],
    [
        "TEXT" => "Акции",
        "LINK" => "/catalog/?filter=sale",
        "SORT" => 400,
    ],
    [
        "TEXT" => "Битрикс",
        "LINK" => "/catalog/?filter=bitrix",
        "SORT" => 500,
    ],
    [
        "TEXT" => "Отзывы",
        "LINK" => "/reviews/",
        "SORT" => 600,
    ],
    [
        "TEXT" => "Как купить",
        "LINK" => "/howto/",
        "SORT" => 700,
    ],
    [
        "TEXT" => "Портфолио",
        "LINK" => "/portfolio/",
        "SORT" => 800,
    ],
    [
        "TEXT" => "Вопрос-ответ",
        "LINK" => "/faq/",
        "SORT" => 900,
    ],
    [
        "TEXT" => "О проекте",
        "LINK" => "/about-service/",
        "SORT" => 1000,
    ],
    [
        "TEXT" => "Контакты",
        "LINK" => "/contacts/",
        "SORT" => 1100,
    ],
];

$menuFile = $_SERVER["DOCUMENT_ROOT"] . "/.top.menu.php";

// Формируем содержимое файла меню
$menuContent = "<?if(!defined(\"B_PROLOG_INCLUDED\") || B_PROLOG_INCLUDED!==true)die();\n";
$menuContent .= "// Меню типа 'top' для шапки сайта\n";
$menuContent .= "// Автоматически создано скриптом setup_top_menu.php\n";
$menuContent .= "\$aMenuLinks = Array(\n";

foreach ($menuItems as $item) {
    $text = addslashes($item["TEXT"]);
    $link = $item["LINK"];
    $sort = $item["SORT"];
    $menuContent .= "\tArray(\n";
    $menuContent .= "\t\t\"{$text}\", \n";
    $menuContent .= "\t\t\"{$link}\", \n";
    $menuContent .= "\t\tArray(), \n";
    $menuContent .= "\t\tArray(), \n";
    $menuContent .= "\t\t\"\" \n";
    $menuContent .= "\t),\n";
}

$menuContent .= ");\n";
$menuContent .= "?>\n";

// Сохраняем файл
if (file_put_contents($menuFile, $menuContent)) {
    echo "Menu file created successfully: {$menuFile}\n";
    echo "Total menu items: " . count($menuItems) . "\n";
    echo "\nMenu items:\n";
    foreach ($menuItems as $item) {
        echo "  - {$item['TEXT']} ({$item['LINK']})\n";
    }
} else {
    echo "Error: Could not create menu file\n";
    exit(1);
}

echo "\nDone!\n";

