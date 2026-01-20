<?php
/**
 * Скрипт для изучения разделов инфоблока услуг и добавления элементов в существующие разделы
 * Запуск: php -f local/scripts/setup_services_sections.php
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

if (!Loader::includeModule("catalog")) {
    echo "Catalog module not installed\n";
    exit(1);
}

// Определяем ID инфоблока услуг
$iblockId = (int)Option::get("main", "fast_iblock_services", 0);
if (!$iblockId) {
    // Пробуем найти по ID 43 или 44
    $iblock43 = \CIBlock::GetByID(43)->Fetch();
    $iblock44 = \CIBlock::GetByID(44)->Fetch();
    if ($iblock43 && $iblock43["CODE"] === "services") {
        $iblockId = 43;
    } elseif ($iblock44 && $iblock44["CODE"] === "services") {
        $iblockId = 44;
    } else {
        // Ищем по коду
        $iblock = \CIBlock::GetList([], ["=CODE" => "services", "TYPE" => "catalog"])->Fetch();
        if ($iblock) {
            $iblockId = (int)$iblock["ID"];
        }
    }
}

if (!$iblockId) {
    echo "Services IBlock not found. Please run setup_services_catalog.php first.\n";
    exit(1);
}

echo "Using IBlock ID: {$iblockId}\n";

// Получаем все существующие разделы
$sections = [];
$rsSections = \CIBlockSection::GetList(
    ["LEFT_MARGIN" => "ASC"],
    ["IBLOCK_ID" => $iblockId, "ACTIVE" => "Y"],
    false,
    ["ID", "NAME", "CODE", "IBLOCK_SECTION_ID", "DEPTH_LEVEL"]
);
while ($section = $rsSections->Fetch()) {
    $sections[$section["ID"]] = $section;
    echo "Section found: ID={$section['ID']}, NAME={$section['NAME']}, CODE={$section['CODE']}, DEPTH={$section['DEPTH_LEVEL']}\n";
}

// Определяем разделы на основе категорий из шаблона
$sectionMap = [
    "design" => ["NAME" => "Дизайн", "CODE" => "design"],
    "integration" => ["NAME" => "Интеграция", "CODE" => "integration"],
    "typesetting" => ["NAME" => "Верстка", "CODE" => "typesetting"],
    "support" => ["NAME" => "Тех поддержка", "CODE" => "support"],
    "content" => ["NAME" => "Контент", "CODE" => "content"],
    "seo" => ["NAME" => "SEO", "CODE" => "seo"],
];

// Создаем разделы, если их нет
$sectionIds = [];
foreach ($sectionMap as $key => $sectionData) {
    // Ищем раздел по коду
    $existing = null;
    foreach ($sections as $section) {
        if ($section["CODE"] === $sectionData["CODE"]) {
            $existing = $section;
            break;
        }
    }
    
    if ($existing) {
        $sectionIds[$key] = (int)$existing["ID"];
        echo "Section '{$sectionData['NAME']}' exists, ID={$sectionIds[$key]}\n";
    } else {
        // Создаем раздел
        $sectionObj = new \CIBlockSection();
        $sectionFields = [
            "IBLOCK_ID" => $iblockId,
            "NAME" => $sectionData["NAME"],
            "CODE" => $sectionData["CODE"],
            "ACTIVE" => "Y",
            "SORT" => 100,
        ];
        $newSectionId = $sectionObj->Add($sectionFields);
        if ($newSectionId) {
            $sectionIds[$key] = (int)$newSectionId;
            echo "Created section '{$sectionData['NAME']}', ID={$sectionIds[$key]}\n";
        } else {
            echo "Error creating section '{$sectionData['NAME']}': " . $sectionObj->LAST_ERROR . "\n";
        }
    }
}

// Helper функция для добавления элемента
function addElementToSection($iblockId, $code, $fields, $sectionId = 0) {
    $exists = \CIBlockElement::GetList([], [
        "IBLOCK_ID" => $iblockId,
        "=CODE" => $code
    ])->Fetch();
    
    if ($exists) {
        // Обновляем раздел, если указан
        if ($sectionId > 0) {
            $el = new \CIBlockElement();
            $el->Update($exists["ID"], ["IBLOCK_SECTION_ID" => $sectionId]);
            echo "Updated section for element {$code} (ID: {$exists['ID']}) to section {$sectionId}\n";
        }
        return (int)$exists["ID"];
    }
    
    $el = new \CIBlockElement();
    $elementFields = array_merge([
        "IBLOCK_ID" => $iblockId,
        "ACTIVE" => "Y",
        "CODE" => $code,
    ], $fields);
    
    if ($sectionId > 0) {
        $elementFields["IBLOCK_SECTION_ID"] = $sectionId;
    }
    
    $id = $el->Add($elementFields);
    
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

// Элементы для каждого раздела
$elementsBySection = [
    "design" => [
        [
            "CODE" => "service-design-main",
            "NAME" => "Разработка дизайна макета на главной",
            "PREVIEW_TEXT" => "Задача организации, в особенности же сложившаяся структура организации способствует подготовки и реализации позиций, занимаемых участниками в отношении поставленных задач.",
            "PREVIEW_PICTURE" => fileArr("/assets/fastonline_static-main/docs/assets/images/card-img-1.jpg"),
            "SORT" => 100,
            "PROPERTY_VALUES" => ["PRICE" => "15000 ₽"],
        ],
        [
            "CODE" => "service-design-banner",
            "NAME" => "Разработка баннера",
            "PREVIEW_TEXT" => "Создание рекламных баннеров для сайта с учетом фирменного стиля и требований к размещению.",
            "PREVIEW_PICTURE" => fileArr("/assets/fastonline_static-main/docs/assets/images/card-img-2.jpg"),
            "SORT" => 200,
            "PROPERTY_VALUES" => ["PRICE" => "5000 ₽"],
        ],
        [
            "CODE" => "service-design-logo",
            "NAME" => "Разработка логотипа",
            "PREVIEW_TEXT" => "Создание уникального логотипа для вашего бренда с учетом современных трендов и требований.",
            "PREVIEW_PICTURE" => fileArr("/assets/fastonline_static-main/docs/assets/images/card-img-3.jpg"),
            "SORT" => 300,
            "PROPERTY_VALUES" => ["PRICE" => "20000 ₽"],
        ],
    ],
    "integration" => [
        [
            "CODE" => "service-integration-payment",
            "NAME" => "Интеграция платежных систем",
            "PREVIEW_TEXT" => "Подключение различных платежных систем: Яндекс.Касса, Робокасса, Сбербанк и другие.",
            "PREVIEW_PICTURE" => fileArr("/assets/fastonline_static-main/docs/assets/images/card-img-1.jpg"),
            "SORT" => 100,
            "PROPERTY_VALUES" => ["PRICE" => "25000 ₽"],
        ],
        [
            "CODE" => "service-integration-crm",
            "NAME" => "Интеграция с CRM",
            "PREVIEW_TEXT" => "Настройка обмена данными между сайтом и CRM-системой для автоматизации бизнес-процессов.",
            "PREVIEW_PICTURE" => fileArr("/assets/fastonline_static-main/docs/assets/images/card-img-2.jpg"),
            "SORT" => 200,
            "PROPERTY_VALUES" => ["PRICE" => "35000 ₽"],
        ],
        [
            "CODE" => "service-integration-api",
            "NAME" => "Разработка API",
            "PREVIEW_TEXT" => "Создание REST API для интеграции с внешними системами и мобильными приложениями.",
            "PREVIEW_PICTURE" => fileArr("/assets/fastonline_static-main/docs/assets/images/card-img-3.jpg"),
            "SORT" => 300,
            "PROPERTY_VALUES" => ["PRICE" => "40000 ₽"],
        ],
    ],
    "typesetting" => [
        [
            "CODE" => "service-typesetting-adaptive",
            "NAME" => "Адаптивная верстка",
            "PREVIEW_TEXT" => "Верстка сайта с адаптацией под все устройства: десктоп, планшет, мобильный телефон.",
            "PREVIEW_PICTURE" => fileArr("/assets/fastonline_static-main/docs/assets/images/card-img-1.jpg"),
            "SORT" => 100,
            "PROPERTY_VALUES" => ["PRICE" => "30000 ₽"],
        ],
        [
            "CODE" => "service-typesetting-pixel",
            "NAME" => "Pixel Perfect верстка",
            "PREVIEW_TEXT" => "Точная верстка по макету с соблюдением всех отступов, размеров и эффектов.",
            "PREVIEW_PICTURE" => fileArr("/assets/fastonline_static-main/docs/assets/images/card-img-2.jpg"),
            "SORT" => 200,
            "PROPERTY_VALUES" => ["PRICE" => "35000 ₽"],
        ],
    ],
    "support" => [
        [
            "CODE" => "service-support-technical",
            "NAME" => "Техническая поддержка",
            "PREVIEW_TEXT" => "Ежедневный мониторинг работы сайта, устранение ошибок, обновление контента.",
            "PREVIEW_PICTURE" => fileArr("/assets/fastonline_static-main/docs/assets/images/card-img-1.jpg"),
            "SORT" => 100,
            "PROPERTY_VALUES" => ["PRICE" => "15000 ₽/мес"],
        ],
        [
            "CODE" => "service-support-updates",
            "NAME" => "Обновления и доработки",
            "PREVIEW_TEXT" => "Регулярные обновления системы, добавление нового функционала, исправление ошибок.",
            "PREVIEW_PICTURE" => fileArr("/assets/fastonline_static-main/docs/assets/images/card-img-2.jpg"),
            "SORT" => 200,
            "PROPERTY_VALUES" => ["PRICE" => "20000 ₽"],
        ],
    ],
    "content" => [
        [
            "CODE" => "service-content-texts",
            "NAME" => "Написание текстов",
            "PREVIEW_TEXT" => "Создание уникальных текстов для сайта: описания товаров, статьи, новости.",
            "PREVIEW_PICTURE" => fileArr("/assets/fastonline_static-main/docs/assets/images/card-img-1.jpg"),
            "SORT" => 100,
            "PROPERTY_VALUES" => ["PRICE" => "500 ₽/1000 знаков"],
        ],
        [
            "CODE" => "service-content-photo",
            "NAME" => "Обработка фотографий",
            "PREVIEW_TEXT" => "Обработка и оптимизация фотографий для сайта: ретушь, цветокоррекция, обрезка.",
            "PREVIEW_PICTURE" => fileArr("/assets/fastonline_static-main/docs/assets/images/card-img-2.jpg"),
            "SORT" => 200,
            "PROPERTY_VALUES" => ["PRICE" => "300 ₽/фото"],
        ],
    ],
    "seo" => [
        [
            "CODE" => "service-seo-audit",
            "NAME" => "SEO-аудит сайта",
            "PREVIEW_TEXT" => "Комплексный анализ сайта на предмет SEO-оптимизации, выявление проблем и рекомендации.",
            "PREVIEW_PICTURE" => fileArr("/assets/fastonline_static-main/docs/assets/images/card-img-1.jpg"),
            "SORT" => 100,
            "PROPERTY_VALUES" => ["PRICE" => "20000 ₽"],
        ],
        [
            "CODE" => "service-seo-optimization",
            "NAME" => "SEO-оптимизация",
            "PREVIEW_TEXT" => "Оптимизация сайта для поисковых систем: мета-теги, структура, внутренняя перелинковка.",
            "PREVIEW_PICTURE" => fileArr("/assets/fastonline_static-main/docs/assets/images/card-img-2.jpg"),
            "SORT" => 200,
            "PROPERTY_VALUES" => ["PRICE" => "25000 ₽"],
        ],
        [
            "CODE" => "service-seo-promotion",
            "NAME" => "Продвижение сайта",
            "PREVIEW_TEXT" => "Комплексное продвижение сайта в поисковых системах: Яндекс и Google.",
            "PREVIEW_PICTURE" => fileArr("/assets/fastonline_static-main/docs/assets/images/card-img-3.jpg"),
            "SORT" => 300,
            "PROPERTY_VALUES" => ["PRICE" => "30000 ₽/мес"],
        ],
    ],
];

// Добавляем элементы в разделы
foreach ($elementsBySection as $sectionKey => $elements) {
    if (!isset($sectionIds[$sectionKey])) {
        echo "Section '{$sectionKey}' not found, skipping elements\n";
        continue;
    }
    
    $sectionId = $sectionIds[$sectionKey];
    echo "\n=== Adding elements to section '{$sectionMap[$sectionKey]['NAME']}' (ID: {$sectionId}) ===\n";
    
    foreach ($elements as $element) {
        $propValues = $element["PROPERTY_VALUES"] ?? [];
        unset($element["PROPERTY_VALUES"]);
        
        $elementId = addElementToSection($iblockId, $element["CODE"], $element, $sectionId);
        
        if ($elementId && !empty($propValues)) {
            \CIBlockElement::SetPropertyValues($elementId, $iblockId, $propValues);
            echo "Set properties for element {$element['CODE']}\n";
        }
        
        // Добавляем цену в каталог
        if ($elementId && !empty($propValues["PRICE"])) {
            // Извлекаем числовое значение цены
            $priceValue = preg_replace('/[^0-9]/', '', $propValues["PRICE"]);
            if ($priceValue) {
                $price = (float)$priceValue;
                $product = \CCatalogProduct::GetByID($elementId);
                if (!$product) {
                    \CCatalogProduct::Add([
                        "ID" => $elementId,
                        "QUANTITY" => 0,
                        "QUANTITY_TRACE" => "N",
                        "CAN_BUY_ZERO" => "Y",
                    ]);
                }
                
                // Получаем ID типа цены BASE
                $priceType = \CCatalogGroup::GetList([], ["BASE" => "Y"])->Fetch();
                if ($priceType) {
                    $priceId = \CPrice::GetList([], [
                        "PRODUCT_ID" => $elementId,
                        "CATALOG_GROUP_ID" => $priceType["ID"]
                    ])->Fetch();
                    
                    if ($priceId) {
                        \CPrice::Update($priceId["ID"], [
                            "PRICE" => $price,
                            "CURRENCY" => "RUB",
                        ]);
                        echo "Updated price for element {$element['CODE']}: {$price} RUB\n";
                    } else {
                        \CPrice::Add([
                            "PRODUCT_ID" => $elementId,
                            "CATALOG_GROUP_ID" => $priceType["ID"],
                            "PRICE" => $price,
                            "CURRENCY" => "RUB",
                        ]);
                        echo "Added price for element {$element['CODE']}: {$price} RUB\n";
                    }
                }
            }
        }
    }
}

echo "\n=== Summary ===\n";
echo "IBlock ID: {$iblockId}\n";
echo "Sections created/found: " . count($sectionIds) . "\n";
foreach ($sectionIds as $key => $id) {
    echo "  - {$sectionMap[$key]['NAME']}: ID={$id}\n";
}

echo "\nDone!\n";

