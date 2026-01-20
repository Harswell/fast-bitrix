<?php
/**
 * Скрипт создания инфоблока типа "catalog" для услуг (ID 43)
 * Запуск: php -f local/scripts/setup_services_catalog.php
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
echo "PROLOG_OK\n";

if (!Loader::includeModule("iblock")) {
    echo "IBlock module not installed\n";
    return;
}
echo "IBLOCK_MODULE_OK\n";

if (!Loader::includeModule("catalog")) {
    echo "Catalog module not installed\n";
    return;
}
echo "CATALOG_MODULE_OK\n";

// Helper functions
function ensureIBlockType($id, $langName = "Каталог") {
    $res = \CIBlockType::GetByID($id);
    if ($res->Fetch()) {
        echo "IBlock type {$id} exists\n";
        return;
    }
    $ibType = new \CIBlockType();
    $ibType->Add([
        "ID" => $id,
        "SECTIONS" => "Y",
        "IN_RSS" => "N",
        "SORT" => 100,
        "LANG" => [
            "ru" => ["NAME" => $langName],
            "en" => ["NAME" => $langName],
        ],
    ]);
    echo "Created iblock type {$id}\n";
}

function createCatalogIBlock($id, $code, $name, $type = "catalog", $siteId = "s1") {
    // Проверяем, существует ли инфоблок с таким ID
    $existing = \CIBlock::GetByID($id)->Fetch();
    if ($existing) {
        echo "IBlock ID {$id} exists: {$existing['NAME']}\n";
        $iblockId = (int)$existing["ID"];
        
        // Проверяем, что это правильный инфоблок
        if ($existing["CODE"] !== $code) {
            echo "Warning: IBlock ID {$id} has different CODE ({$existing['CODE']} vs {$code})\n";
        }
    } else {
        // Проверяем, существует ли инфоблок с таким кодом
        $existingByCode = \CIBlock::GetList([], ["=CODE" => $code, "TYPE" => $type])->Fetch();
        if ($existingByCode) {
            echo "IBlock with CODE {$code} exists with ID {$existingByCode['ID']}\n";
            $iblockId = (int)$existingByCode["ID"];
        } else {
            // Создаем новый инфоблок
            $ib = new \CIBlock();
            $fields = [
                "ACTIVE" => "Y",
                "NAME" => $name,
                "CODE" => $code,
                "IBLOCK_TYPE_ID" => $type,
                "SITE_ID" => $siteId,
                "VERSION" => 2,
                "SORT" => 100,
                "LIST_PAGE_URL" => "/services/",
                "DETAIL_PAGE_URL" => "/services/#ELEMENT_CODE#/",
                "SECTION_PAGE_URL" => "/services/#SECTION_CODE#/",
            ];
            $iblockId = $ib->Add($fields);
            if (!$iblockId) {
                echo "Error creating iblock: " . $ib->LAST_ERROR . "\n";
                return 0;
            }
            echo "Created iblock {$name}, ID={$iblockId}\n";
        }
    }
    
    // Устанавливаем права доступа
    \CIBlock::SetPermission($iblockId, [
        1 => "X", // Администраторы
        2 => "R", // Все пользователи
    ]);
    
    // Добавляем в каталог
    $catalog = new \CCatalog();
    $catalogRes = \CCatalog::GetList([], ["IBLOCK_ID" => $iblockId])->Fetch();
    if (!$catalogRes) {
        $catalog->Add([
            "IBLOCK_ID" => $iblockId,
            "YANDEX_EXPORT" => "N",
            "SUBSCRIPTION" => "N",
        ]);
        echo "Added to catalog module\n";
    } else {
        echo "Already in catalog module\n";
    }
    
    return (int)$iblockId;
}

function ensureProperty($iblockId, $prop) {
    $exists = \CIBlockProperty::GetList([], [
        "IBLOCK_ID" => $iblockId,
        "=CODE" => $prop["CODE"]
    ])->Fetch();
    
    if ($exists) {
        echo "Property {$prop['CODE']} exists\n";
        return;
    }
    
    $propApi = new \CIBlockProperty();
    $propId = $propApi->Add(array_merge([
        "IBLOCK_ID" => $iblockId,
        "ACTIVE" => "Y",
    ], $prop));
    
    if ($propId) {
        echo "Created property {$prop['CODE']}\n";
    } else {
        echo "Error creating property {$prop['CODE']}: " . $propApi->LAST_ERROR . "\n";
    }
}

function addElement($iblockId, $code, $fields) {
    $exists = \CIBlockElement::GetList([], [
        "IBLOCK_ID" => $iblockId,
        "=CODE" => $code
    ])->Fetch();
    
    if ($exists) {
        echo "Element {$code} exists (ID: {$exists['ID']})\n";
        return (int)$exists["ID"];
    }
    
    $el = new \CIBlockElement();
    $id = $el->Add(array_merge([
        "IBLOCK_ID" => $iblockId,
        "ACTIVE" => "Y",
        "CODE" => $code,
    ], $fields));
    
    if (!$id) {
        echo "Error adding element {$code}: " . $el->LAST_ERROR . "\n";
        return 0;
    }
    
    echo "Added element {$code}, ID={$id}\n";
    return (int)$id;
}

function fileArr($relPath) {
    $path = $_SERVER["DOCUMENT_ROOT"] . $relPath;
    if (!file_exists($path)) {
        echo "File not found: {$path}\n";
        return false;
    }
    return \CFile::MakeFileArray($path);
}

// 1. Убеждаемся, что тип "catalog" существует
ensureIBlockType("catalog", "Каталог");

// 2. Создаем инфоблок для услуг
$iblockId = createCatalogIBlock(43, "services", "Услуги", "catalog", "s1");

if (!$iblockId) {
    echo "Failed to create iblock\n";
    exit(1);
}

// 3. Создаем свойства
$properties = [
    [
        "NAME" => "Цена",
        "CODE" => "PRICE",
        "PROPERTY_TYPE" => "S",
        "SORT" => "100",
    ],
    [
        "NAME" => "Текст кнопки",
        "CODE" => "BTN_TEXT",
        "PROPERTY_TYPE" => "S",
        "SORT" => "200",
    ],
    [
        "NAME" => "Ссылка кнопки",
        "CODE" => "BTN_LINK",
        "PROPERTY_TYPE" => "S",
        "SORT" => "300",
    ],
];

foreach ($properties as $prop) {
    ensureProperty($iblockId, $prop);
}

// 4. Добавляем тестовые элементы
$elements = [
    [
        "CODE" => "service-support",
        "NAME" => "Поддержка и доработки",
        "PREVIEW_TEXT" => "Техническая поддержка, исправления и улучшения текущего сайта. Регулярные обновления, мониторинг работы, устранение ошибок.",
        "PREVIEW_PICTURE" => fileArr("/assets/fastonline_static-main/docs/assets/images/card-img-1.jpg"),
        "SORT" => 100,
        "PROPERTY_VALUES" => [
            "PRICE" => "от 10 000 ₽",
            "BTN_TEXT" => "Оставить заявку",
            "BTN_LINK" => "/services/support/",
        ],
    ],
    [
        "CODE" => "service-new-site",
        "NAME" => "Новый сайт под ключ",
        "PREVIEW_TEXT" => "Запуск нового проекта на Bitrix с адаптивной версткой и интеграциями. Полный цикл разработки от дизайна до запуска.",
        "PREVIEW_PICTURE" => fileArr("/assets/fastonline_static-main/docs/assets/images/card-img-2.jpg"),
        "SORT" => 200,
        "PROPERTY_VALUES" => [
            "PRICE" => "от 90 000 ₽",
            "BTN_TEXT" => "Оставить заявку",
            "BTN_LINK" => "/services/new-site/",
        ],
    ],
    [
        "CODE" => "service-integration",
        "NAME" => "Интеграции и API",
        "PREVIEW_TEXT" => "Подключение платежей, CRM, маркетплейсов, шины данных. Настройка обмена данными между системами.",
        "PREVIEW_PICTURE" => fileArr("/assets/fastonline_static-main/docs/assets/images/card-img-3.jpg"),
        "SORT" => 300,
        "PROPERTY_VALUES" => [
            "PRICE" => "от 30 000 ₽",
            "BTN_TEXT" => "Оставить заявку",
            "BTN_LINK" => "/services/integration/",
        ],
    ],
    [
        "CODE" => "service-audit",
        "NAME" => "Аудит и оптимизация",
        "PREVIEW_TEXT" => "Производительность, безопасность, UX-аудит, рекомендации по улучшениям. Комплексный анализ и план действий.",
        "PREVIEW_PICTURE" => fileArr("/assets/fastonline_static-main/docs/assets/images/preview-2.png"),
        "SORT" => 400,
        "PROPERTY_VALUES" => [
            "PRICE" => "от 15 000 ₽",
            "BTN_TEXT" => "Оставить заявку",
            "BTN_LINK" => "/services/audit/",
        ],
    ],
];

foreach ($elements as $element) {
    $propValues = $element["PROPERTY_VALUES"] ?? [];
    unset($element["PROPERTY_VALUES"]);
    
    $elementId = addElement($iblockId, $element["CODE"], $element);
    
    if ($elementId && !empty($propValues)) {
        \CIBlockElement::SetPropertyValues($elementId, $iblockId, $propValues);
        echo "Set properties for element {$element['CODE']}\n";
    }
}

// 5. Сохраняем ID в опциях
Option::set("main", "fast_iblock_services", $iblockId);
echo "Saved iblock ID {$iblockId} to options\n";

echo "Done! IBlock ID: {$iblockId}\n";

