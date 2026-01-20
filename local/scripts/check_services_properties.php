<?php
/**
 * Скрипт для проверки свойств инфоблока услуг
 */
use Bitrix\Main\Loader;
use Bitrix\Main\Config\Option;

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

if (!Loader::includeModule("iblock")) {
    echo "IBlock module not installed\n";
    exit(1);
}

$iblockId = (int)Option::get("main", "fast_iblock_services", 0);
if (!$iblockId) {
    $res = \CIBlock::GetList([], ["=CODE" => "services", "TYPE" => "catalog"]);
    if ($iblock = $res->Fetch()) {
        $iblockId = (int)$iblock["ID"];
    }
}

if (!$iblockId) {
    echo "IBlock not found\n";
    exit(1);
}

echo "IBlock ID: {$iblockId}\n\n";

// Получаем все свойства
echo "Properties:\n";
$props = \CIBlockProperty::GetList(["SORT" => "ASC"], ["IBLOCK_ID" => $iblockId]);
while ($prop = $props->Fetch()) {
    echo "  - {$prop['NAME']} (CODE: {$prop['CODE']}, TYPE: {$prop['PROPERTY_TYPE']}, MULTIPLE: {$prop['MULTIPLE']})\n";
}

// Получаем все элементы
echo "\nElements:\n";
$elements = \CIBlockElement::GetList(
    ["SORT" => "ASC"],
    ["IBLOCK_ID" => $iblockId, "ACTIVE" => "Y"],
    false,
    false,
    ["ID", "NAME", "CODE"]
);
while ($element = $elements->Fetch()) {
    echo "  - {$element['NAME']} (ID: {$element['ID']}, CODE: {$element['CODE']})\n";
}







