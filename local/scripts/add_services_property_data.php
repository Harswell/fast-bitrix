<?php
/**
 * Скрипт для добавления данных в свойство услуг
 * Создает/находит свойство "Дополнительные услуги" и добавляет по 2-3 значения для каждого элемента
 * Запуск: php -f local/scripts/add_services_property_data.php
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

// Получаем ID инфоблока услуг
$iblockId = (int)Option::get("main", "fast_iblock_services", 0);
if (!$iblockId) {
    $res = \CIBlock::GetList([], ["=CODE" => "services", "TYPE" => "catalog"]);
    if ($iblock = $res->Fetch()) {
        $iblockId = (int)$iblock["ID"];
    }
}

if (!$iblockId) {
    echo "IBlock услуг не найден\n";
    exit(1);
}

echo "IBlock ID: {$iblockId}\n\n";

// Ищем существующие множественные свойства или создаем новое
echo "Поиск подходящего свойства...\n";
$propRes = \CIBlockProperty::GetList(["SORT" => "ASC"], ["IBLOCK_ID" => $iblockId]);
$property = null;
$propertyCode = null;
$propertyName = null;

// Сначала ищем существующее множественное свойство с подходящим названием
while ($prop = $propRes->Fetch()) {
    $propNameLower = mb_strtolower($prop["NAME"]);
    if ($prop["MULTIPLE"] === "Y" && (
        strpos($propNameLower, "услуг") !== false ||
        strpos($propNameLower, "service") !== false ||
        strpos($propNameLower, "дополнительн") !== false ||
        strpos($propNameLower, "список") !== false
    )) {
        $property = $prop;
        $propertyCode = !empty($prop["CODE"]) ? $prop["CODE"] : $prop["ID"];
        $propertyName = $prop["NAME"];
        echo "Найдено подходящее свойство: {$propertyName} (CODE: {$propertyCode}, ID: {$prop['ID']})\n";
        break;
    }
}

// Если не нашли, создаем новое свойство
if (!$property) {
    $propertyCode = "SERVICES_LIST";
    $propertyName = "Список услуг";
    
    $prop = new \CIBlockProperty();
    $propFields = [
        "IBLOCK_ID" => $iblockId,
        "NAME" => $propertyName,
        "CODE" => $propertyCode,
        "PROPERTY_TYPE" => "S", // Строка
        "MULTIPLE" => "Y", // Множественное
        "SORT" => "400",
        "ACTIVE" => "Y",
    ];
    $propId = $prop->Add($propFields);
    if ($propId) {
        echo "Создано новое свойство: {$propertyName} (ID: {$propId}, CODE: {$propertyCode})\n";
    } else {
        echo "Ошибка создания свойства: " . $prop->LAST_ERROR . "\n";
        exit(1);
    }
}

// Данные для добавления в свойство (по 2-3 значения на каждый элемент)
$servicesData = [
    "service-support" => [
        "Консультация по техническим вопросам",
        "Мониторинг работы сайта",
        "Резервное копирование данных"
    ],
    "service-new-site" => [
        "Адаптивная верстка",
        "Интеграция с CRM",
        "Настройка SEO"
    ],
    "service-integration" => [
        "Подключение платежных систем",
        "Интеграция с 1С",
        "Настройка API"
    ],
    "service-audit" => [
        "Анализ производительности",
        "Проверка безопасности",
        "Рекомендации по оптимизации"
    ],
];

// Получаем все элементы инфоблока
$elements = \CIBlockElement::GetList(
    ["SORT" => "ASC"],
    ["IBLOCK_ID" => $iblockId, "ACTIVE" => "Y"],
    false,
    false,
    ["ID", "NAME", "CODE"]
);

$processedCount = 0;
while ($element = $elements->Fetch()) {
    $elementCode = $element["CODE"] ?? "";
    $elementId = (int)$element["ID"];
    
    // Определяем данные для этого элемента
    $values = [];
    if (!empty($elementCode) && isset($servicesData[$elementCode])) {
        $values = $servicesData[$elementCode];
    } else {
        // Если нет специальных данных, добавляем общие значения
        $values = [
            "Дополнительная консультация",
            "Техническая поддержка",
            "Обновление системы"
        ];
    }
    
    // Устанавливаем значения свойства
    if (!empty($values)) {
        // Для множественных свойств SetPropertyValues принимает массив значений
        // Формируем правильный формат: массив, где ключ - код свойства, значение - массив значений
        $propData = [$propertyCode => $values];
        
        // Устанавливаем значения свойства
        $result = \CIBlockElement::SetPropertyValues($elementId, $iblockId, $propData);
        
        if ($result) {
            echo "Добавлены данные для элемента: {$element['NAME']} (ID: {$elementId}, CODE: {$elementCode})\n";
            echo "  Значения (" . count($values) . "): " . implode(", ", $values) . "\n";
            $processedCount++;
        } else {
            echo "Ошибка при добавлении данных для элемента: {$element['NAME']} (ID: {$elementId})\n";
        }
    }
}

echo "\nОбработано элементов: {$processedCount}\n";
echo "Готово!\n";







