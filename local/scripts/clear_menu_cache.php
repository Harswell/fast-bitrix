<?php
/**
 * Скрипт очистки кеша меню
 * Запуск: php -f local/scripts/clear_menu_cache.php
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

use Bitrix\Main\Application;

// Очистка кеша меню
$cacheDir = $_SERVER["DOCUMENT_ROOT"] . "/bitrix/cache/s1/bitrix/menu";
if (is_dir($cacheDir)) {
    $files = glob($cacheDir . "/*");
    foreach ($files as $file) {
        if (is_file($file)) {
            unlink($file);
            echo "Deleted: " . basename($file) . "\n";
        }
    }
    echo "Menu cache cleared\n";
} else {
    echo "Cache directory not found: {$cacheDir}\n";
}

// Очистка через CACHE_MANAGER
if (isset($GLOBALS["CACHE_MANAGER"])) {
    $GLOBALS["CACHE_MANAGER"]->CleanDir("menu");
    echo "Menu cache cleared via CACHE_MANAGER\n";
}

// Очистка managed cache
$managedCacheDir = $_SERVER["DOCUMENT_ROOT"] . "/bitrix/managed_cache/MYSQL";
if (is_dir($managedCacheDir)) {
    $files = glob($managedCacheDir . "/*menu*");
    foreach ($files as $file) {
        if (is_file($file)) {
            unlink($file);
            echo "Deleted managed cache: " . basename($file) . "\n";
        }
    }
}

// Проверка файла меню
$menuFile = $_SERVER["DOCUMENT_ROOT"] . "/.top.menu.php";
if (file_exists($menuFile)) {
    echo "\nMenu file exists: {$menuFile}\n";
    $content = file_get_contents($menuFile);
    $count = substr_count($content, 'Array(') - 1; // Минус один для основного массива
    echo "Menu items found: {$count}\n";
    
    // Проверяем синтаксис
    $oldErrorReporting = error_reporting(0);
    ob_start();
    include $menuFile;
    $output = ob_get_clean();
    error_reporting($oldErrorReporting);
    
    if (isset($aMenuLinks) && is_array($aMenuLinks)) {
        echo "Menu file is valid. Total items: " . count($aMenuLinks) . "\n";
        echo "\nMenu items:\n";
        foreach ($aMenuLinks as $index => $item) {
            if (is_array($item) && isset($item[0])) {
                echo "  " . ($index + 1) . ". " . $item[0] . " -> " . $item[1] . "\n";
            }
        }
    } else {
        echo "WARNING: Menu file exists but \$aMenuLinks is not set or not an array\n";
    }
} else {
    echo "ERROR: Menu file not found: {$menuFile}\n";
    echo "Run: php -f local/scripts/setup_top_menu.php\n";
}

echo "\nDone! Please refresh your browser to see the changes.\n";

