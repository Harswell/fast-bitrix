<?php
/**
 * Одноразовый скрипт создания инфоблоков fastonline и наполнения тестовыми данными.
 * Запуск: php -f local/scripts/setup_fast_iblocks.php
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
set_error_handler(function ($errno, $errstr, $errfile, $errline) {
    echo "PHP Error [{$errno}] {$errstr} in {$errfile}:{$errline}\n";
    return false;
});
register_shutdown_function(function () {
    $e = error_get_last();
    if ($e) {
        echo "Shutdown error: {$e['message']} in {$e['file']}:{$e['line']}\n";
    }
});
try {
    $cfg = \Bitrix\Main\Config\Configuration::getInstance();
    $cfg->add('exception_handling', [
        'debug' => true,
        'handled_errors_types' => E_ALL | E_STRICT,
        'exception_errors_types' => E_ALL | E_STRICT,
        'ignore_silence' => false,
    ]);
} catch (\Throwable $e) {
    echo "Config set error: " . $e->getMessage() . PHP_EOL;
}

// Force debug for exception handling in CLI
try {
    $cfg = \Bitrix\Main\Config\Configuration::getInstance();
    $cfg->add('exception_handling', [
        'debug' => true,
        'handled_errors_types' => E_ALL | E_STRICT,
        'exception_errors_types' => E_ALL | E_STRICT,
        'ignore_silence' => false,
    ]);
} catch (\Throwable $e) {
    echo "Config set error: " . $e->getMessage() . PHP_EOL;
}

if (!Loader::includeModule("iblock")) {
    echo "IBlock module not installed\n";
    return;
}
echo "IBLOCK_MODULE_OK\n";

// Helpers
function createIBlockTypeIfNotExists($id, $langName = "Контент") {
    $res = \CIBlockType::GetByID($id);
    if ($res->Fetch()) {
        return;
    }
    $ibType = new \CIBlockType();
    $ibType->Add([
        "ID" => $id,
        "SECTIONS" => "N",
        "IN_RSS" => "N",
        "SORT" => 500,
        "LANG" => [
            "ru" => ["NAME" => $langName],
            "en" => ["NAME" => $langName],
        ],
    ]);
    echo "Created iblock type {$id}\n";
}

function createIBlock($code, $name, $type, $siteId = "s1", $fields = [], $props = []) {
    $existing = \CIBlock::GetList([], ["=CODE" => $code, "TYPE" => $type])->Fetch();
    if ($existing) {
        echo "IBlock {$code} exists, ID=" . $existing["ID"] . "\n";
        ensurePermissions((int)$existing["ID"]);
        return (int)$existing["ID"];
    }
    $ib = new \CIBlock();
    $fieldsDefault = [
        "ACTIVE" => "Y",
        "NAME" => $name,
        "CODE" => $code,
        "IBLOCK_TYPE_ID" => $type,
        "SITE_ID" => $siteId,
        "VERSION" => 2,
        "LIST_PAGE_URL" => "",
        "DETAIL_PAGE_URL" => "",
    ];
    $iblockId = $ib->Add(array_merge($fieldsDefault, $fields));
    if (!$iblockId) {
        echo "Error creating {$code}: " . $ib->LAST_ERROR . "\n";
        return 0;
    }
    echo "Created iblock {$code}, ID={$iblockId}\n";
    ensurePermissions($iblockId);
    // Props
    ensureProps($iblockId, $props);
    return (int)$iblockId;
}

function ensureProps($iblockId, $props)
{
    if (!$props) return;
    $propApi = new \CIBlockProperty();
    foreach ($props as $prop) {
        $exists = \CIBlockProperty::GetList([], ["IBLOCK_ID" => $iblockId, "=CODE" => $prop["CODE"]])->Fetch();
        if ($exists) {
            continue;
        }
        $propApi->Add(array_merge(["IBLOCK_ID" => $iblockId], $prop));
    }
}

function addElementIfNotExists($iblockId, $code, $fields) {
    $exists = \CIBlockElement::GetList([], ["IBLOCK_ID" => $iblockId, "=CODE" => $code])->Fetch();
    if ($exists) {
        echo "Element {$code} exists (IBLOCK {$iblockId})\n";
        return (int)$exists["ID"];
    }
    $el = new \CIBlockElement();
    $id = $el->Add(array_merge([
        "IBLOCK_ID" => $iblockId,
        "ACTIVE" => "Y",
        "CODE" => $code,
    ], $fields));
    if (!$id) {
        echo "Error add element {$code}: " . $el->LAST_ERROR . "\n";
        return 0;
    }
    echo "Added element {$code}, ID={$id}\n";
    return (int)$id;
}

function ensurePermissions($iblockId)
{
    if (!$iblockId) {
        return;
    }
    // 1 - Администраторы, 2 - Все пользователи (в т.ч. неавторизованные)
    \CIBlock::SetPermission($iblockId, [
        1 => "X",
        2 => "R",
    ]);
}

function fileArr($relPath) {
    $path = $_SERVER["DOCUMENT_ROOT"] . $relPath;
    if (!file_exists($path)) {
        echo "File not found: {$path}\n";
        return false;
    }
    return \CFile::MakeFileArray($path);
}

// 1. Тип
$type = "fast_content";
createIBlockTypeIfNotExists($type, "Fastonline контент");

// 2. IBlocks definitions
$defs = [
    "hero" => [
        "NAME" => "Hero",
        "PROPS" => [],
        "ELEMENTS" => [
            [
                "CODE" => "hero-main",
                "NAME" => "Сайты - быстро, качественно по-божески",
                "DETAIL_TEXT" => "Веб и мобильная разработка. Бэкенд и интеграции любой сложности. Проектирование архитектуры и управление процессами.",
                "PREVIEW_PICTURE" => fileArr("/assets/fastonline_static-main/docs/assets/images/preview-1.png")
            ],
        ],
    ],
    "steps" => [
        "NAME" => "Steps",
        "PROPS" => [],
        "ELEMENTS" => [
            ["CODE" => "step-1", "NAME" => "Шаг 1", "PREVIEW_TEXT" => "Авторизуйтесь или зарегистрируйтесь на сайте Fast.online"],
            ["CODE" => "step-2", "NAME" => "Шаг 2", "PREVIEW_TEXT" => "Выберите услугу и нажмите «Оставить заявку». Опишите задачу"],
            ["CODE" => "step-3", "NAME" => "Шаг 3", "PREVIEW_TEXT" => "Менеджер свяжется с вами, чтобы уточнить детали"],
            ["CODE" => "step-4", "NAME" => "Шаг 4", "PREVIEW_TEXT" => "Оплачиваете услугу через личный кабинет после выполнения"],
        ],
    ],
    "services" => [
        "NAME" => "Services",
        "PROPS" => [
            ["NAME" => "PRICE", "CODE" => "PRICE", "PROPERTY_TYPE" => "S"],
            ["NAME" => "BTN_TEXT", "CODE" => "BTN_TEXT", "PROPERTY_TYPE" => "S"],
            ["NAME" => "BTN_LINK", "CODE" => "BTN_LINK", "PROPERTY_TYPE" => "S"],
        ],
        "ELEMENTS" => [
            [
                "CODE" => "service-support",
                "NAME" => "Поддержка и доработки",
                "PREVIEW_TEXT" => "Техническая поддержка, исправления и улучшения текущего сайта.",
                "PREVIEW_PICTURE" => fileArr("/assets/fastonline_static-main/docs/assets/images/card-img-1.jpg"),
                "PROPERTY_VALUES" => ["PRICE" => "от 10 000 ₽", "BTN_TEXT" => "Оставить заявку", "BTN_LINK" => "/services/"],
            ],
            [
                "CODE" => "service-new-site",
                "NAME" => "Новый сайт под ключ",
                "PREVIEW_TEXT" => "Запуск нового проекта на Bitrix с адаптивной версткой и интеграциями.",
                "PREVIEW_PICTURE" => fileArr("/assets/fastonline_static-main/docs/assets/images/card-img-2.jpg"),
                "PROPERTY_VALUES" => ["PRICE" => "от 90 000 ₽", "BTN_TEXT" => "Оставить заявку", "BTN_LINK" => "/services/"],
            ],
            [
                "CODE" => "service-integration",
                "NAME" => "Интеграции и API",
                "PREVIEW_TEXT" => "Подключение платежей, CRM, маркетплейсов, шины данных.",
                "PREVIEW_PICTURE" => fileArr("/assets/fastonline_static-main/docs/assets/images/card-img-3.jpg"),
                "PROPERTY_VALUES" => ["PRICE" => "от 30 000 ₽", "BTN_TEXT" => "Оставить заявку", "BTN_LINK" => "/services/"],
            ],
            [
                "CODE" => "service-audit",
                "NAME" => "Аудит и оптимизация",
                "PREVIEW_TEXT" => "Производительность, безопасность, UX-аудит, рекомендации по улучшениям.",
                "PREVIEW_PICTURE" => fileArr("/assets/fastonline_static-main/docs/assets/images/preview-2.png"),
                "PROPERTY_VALUES" => ["PRICE" => "от 15 000 ₽", "BTN_TEXT" => "Оставить заявку", "BTN_LINK" => "/services/"],
            ],
        ],
    ],
    "promo" => [
        "NAME" => "Promo",
        "PROPS" => [
            ["NAME" => "BTN_TEXT", "CODE" => "BTN_TEXT", "PROPERTY_TYPE" => "S"],
            ["NAME" => "BTN_LINK", "CODE" => "BTN_LINK", "PROPERTY_TYPE" => "S"],
        ],
        "ELEMENTS" => [
            [
                "CODE" => "promo-bonus",
                "NAME" => "Забирай 1500 бонусов на свой счет",
                "DETAIL_TEXT" => "Первым 500 зарегистрированным пользователям начислим 1500 бонусов на счет.",
                "PROPERTY_VALUES" => ["BTN_TEXT" => "Хочу бонус", "BTN_LINK" => "#"],
            ],
        ],
    ],
    "benefits" => [
        "NAME" => "Benefits",
        "PROPS" => [
            ["NAME" => "ICON", "CODE" => "ICON", "PROPERTY_TYPE" => "F"],
            ["NAME" => "ICON_SVG", "CODE" => "ICON_SVG", "PROPERTY_TYPE" => "S"],
        ],
        "ELEMENTS" => [
            [
                "CODE" => "benefit-pricing",
                "NAME" => "Четкое ценообразование",
                "PREVIEW_TEXT" => "Понимание объема работ и стоимости по микрозадачам.",
                "PROPERTY_VALUES" => ["ICON_SVG" => "icon-fire"],
            ],
            [
                "CODE" => "benefit-reliability",
                "NAME" => "Надежность",
                "PREVIEW_TEXT" => "Работа по договору, акты, SLA, прозрачные процессы.",
                "PROPERTY_VALUES" => ["ICON_SVG" => "icon-shield"],
            ],
            [
                "CODE" => "benefit-price",
                "NAME" => "Низкие цены",
                "PREVIEW_TEXT" => "Используем готовые решения и наработки — меньше затрат.",
                "PROPERTY_VALUES" => ["ICON_SVG" => "icon-money"],
            ],
            [
                "CODE" => "benefit-speed",
                "NAME" => "Быстрый старт",
                "PREVIEW_TEXT" => "Шаблоны, библиотека компонентов и готовые интеграции ускоряют запуск.",
                "PROPERTY_VALUES" => ["ICON_SVG" => "icon-lightning"],
            ],
        ],
    ],
    "reviews" => [
        "NAME" => "Reviews",
        "PROPS" => [
            ["NAME" => "POSITION", "CODE" => "POSITION", "PROPERTY_TYPE" => "S"],
            ["NAME" => "RATING", "CODE" => "RATING", "PROPERTY_TYPE" => "N"],
        ],
        "ELEMENTS" => [
            [
                "CODE" => "review-valeria",
                "NAME" => "Валерия",
                "PREVIEW_TEXT" => "быстрое, удобное в управлении, адаптивное. Взяли его под тематику продажи авто аккумуляторов и авто масел. Выбором полностью довольны. Отдельное спасибо техподдержке за терпение и оперативное реагирование на наши вопросы.",
                "PREVIEW_PICTURE" => fileArr("/assets/fastonline_static-main/docs/assets/images/img-2.jpg"),
                "PROPERTY_VALUES" => ["POSITION" => "Директор по маркетингу", "RATING" => 5],
            ],
            [
                "CODE" => "review-ivan",
                "NAME" => "Иван Иванов",
                "PREVIEW_TEXT" => "Команда быстро доработала наш сайт и настроила интеграции с CRM. Работа выполнена качественно и в срок.",
                "PREVIEW_PICTURE" => fileArr("/assets/fastonline_static-main/docs/assets/images/img-2.jpg"),
                "PROPERTY_VALUES" => ["POSITION" => "Директор", "RATING" => 5],
            ],
            [
                "CODE" => "review-anna",
                "NAME" => "Анна Петрова",
                "PREVIEW_TEXT" => "Понравилась прозрачность по стоимости задач и качество верстки. Все сделано профессионально.",
                "PREVIEW_PICTURE" => fileArr("/assets/fastonline_static-main/docs/assets/images/img-2.jpg"),
                "PROPERTY_VALUES" => ["POSITION" => "Маркетолог", "RATING" => 5],
            ],
            [
                "CODE" => "review-sergey",
                "NAME" => "Сергей Смирнов",
                "PREVIEW_TEXT" => "Быстро подключили оплату и сделали мобильную версию без багов. Отличная работа!",
                "PREVIEW_PICTURE" => fileArr("/assets/fastonline_static-main/docs/assets/images/img-2.jpg"),
                "PROPERTY_VALUES" => ["POSITION" => "Руководитель e-commerce", "RATING" => 4],
            ],
            [
                "CODE" => "review-maria",
                "NAME" => "Мария Козлова",
                "PREVIEW_TEXT" => "Шаблон полностью соответствует нашим требованиям. Адаптивная верстка работает отлично на всех устройствах.",
                "PREVIEW_PICTURE" => fileArr("/assets/fastonline_static-main/docs/assets/images/img-2.jpg"),
                "PROPERTY_VALUES" => ["POSITION" => "Веб-дизайнер", "RATING" => 5],
            ],
            [
                "CODE" => "review-dmitry",
                "NAME" => "Дмитрий Волков",
                "PREVIEW_TEXT" => "Отличный сервис и поддержка. Помогли настроить интеграцию с 1С, все работает стабильно.",
                "PREVIEW_PICTURE" => fileArr("/assets/fastonline_static-main/docs/assets/images/img-2.jpg"),
                "PROPERTY_VALUES" => ["POSITION" => "IT-директор", "RATING" => 5],
            ],
            [
                "CODE" => "review-elena",
                "NAME" => "Елена Соколова",
                "PREVIEW_TEXT" => "Быстро запустили интернет-магазин. Качество кода на высоте, все работает быстро и без сбоев.",
                "PREVIEW_PICTURE" => fileArr("/assets/fastonline_static-main/docs/assets/images/img-2.jpg"),
                "PROPERTY_VALUES" => ["POSITION" => "Коммерческий директор", "RATING" => 5],
            ],
            [
                "CODE" => "review-alexander",
                "NAME" => "Александр Новиков",
                "PREVIEW_TEXT" => "Хороший выбор шаблонов, удобная админка. Рекомендую для быстрого старта бизнеса.",
                "PREVIEW_PICTURE" => fileArr("/assets/fastonline_static-main/docs/assets/images/img-2.jpg"),
                "PROPERTY_VALUES" => ["POSITION" => "Предприниматель", "RATING" => 4],
            ],
            [
                "CODE" => "review-olga",
                "NAME" => "Ольга Морозова",
                "PREVIEW_TEXT" => "Техподдержка отвечает быстро, всегда готовы помочь. Шаблон легко кастомизируется под наши нужды.",
                "PREVIEW_PICTURE" => fileArr("/assets/fastonline_static-main/docs/assets/images/img-2.jpg"),
                "PROPERTY_VALUES" => ["POSITION" => "Менеджер проекта", "RATING" => 5],
            ],
            [
                "CODE" => "review-pavel",
                "NAME" => "Павел Лебедев",
                "PREVIEW_TEXT" => "Использовали шаблон для запуска онлайн-школы. Все функции работают отлично, студенты довольны.",
                "PREVIEW_PICTURE" => fileArr("/assets/fastonline_static-main/docs/assets/images/img-2.jpg"),
                "PROPERTY_VALUES" => ["POSITION" => "Основатель онлайн-школы", "RATING" => 5],
            ],
            [
                "CODE" => "review-tatiana",
                "NAME" => "Татьяна Орлова",
                "PREVIEW_TEXT" => "Отличное соотношение цена-качество. Шаблон полностью готов к использованию, не нужно ничего дорабатывать.",
                "PREVIEW_PICTURE" => fileArr("/assets/fastonline_static-main/docs/assets/images/img-2.jpg"),
                "PROPERTY_VALUES" => ["POSITION" => "Маркетолог", "RATING" => 5],
            ],
            [
                "CODE" => "review-viktor",
                "NAME" => "Виктор Петров",
                "PREVIEW_TEXT" => "Быстро настроили сайт под наш бренд. Дизайн современный, функционал полный. Рекомендую!",
                "PREVIEW_PICTURE" => fileArr("/assets/fastonline_static-main/docs/assets/images/img-2.jpg"),
                "PROPERTY_VALUES" => ["POSITION" => "Бренд-менеджер", "RATING" => 5],
            ],
        ],
    ],
    "clients" => [
        "NAME" => "Clients",
        "PROPS" => [
            ["NAME" => "LINK", "CODE" => "LINK", "PROPERTY_TYPE" => "S"],
        ],
        "ELEMENTS" => [
            [
                "CODE" => "client-1",
                "NAME" => "Клиент 1",
                "PREVIEW_PICTURE" => fileArr("/assets/fastonline_static-main/docs/assets/images/logo-client-1.png"),
                "PROPERTY_VALUES" => ["LINK" => "#"],
            ],
            [
                "CODE" => "client-2",
                "NAME" => "Клиент 2",
                "PREVIEW_PICTURE" => fileArr("/assets/fastonline_static-main/docs/assets/images/logo-client-2.png"),
                "PROPERTY_VALUES" => ["LINK" => "#"],
            ],
            [
                "CODE" => "client-3",
                "NAME" => "Клиент 3",
                "PREVIEW_PICTURE" => fileArr("/assets/fastonline_static-main/docs/assets/images/logo-client-3.png"),
                "PROPERTY_VALUES" => ["LINK" => "#"],
            ],
            [
                "CODE" => "client-4",
                "NAME" => "Клиент 4",
                "PREVIEW_PICTURE" => fileArr("/assets/fastonline_static-main/docs/assets/images/logo-client-4.png"),
                "PROPERTY_VALUES" => ["LINK" => "#"],
            ],
        ],
    ],
    "faq" => [
        "NAME" => "FAQ",
        "PROPS" => [],
        "ELEMENTS" => [
            [
                "CODE" => "faq-1",
                "NAME" => "Сколько длится запуск проекта?",
                "DETAIL_TEXT" => "От 2 до 6 недель в зависимости от объема и интеграций.",
            ],
            [
                "CODE" => "faq-2",
                "NAME" => "Можно ли дорабатывать существующий сайт?",
                "DETAIL_TEXT" => "Да, делаем аудит, план работ и приступаем к доработкам.",
            ],
            [
                "CODE" => "faq-3",
                "NAME" => "Работаете ли по договору?",
                "DETAIL_TEXT" => "Да, предоставляем договор, счета, акты, SLA при необходимости.",
            ],
            [
                "CODE" => "faq-4",
                "NAME" => "Какие технологии поддерживаете?",
                "DETAIL_TEXT" => "Bitrix, интеграции с CRM, платежи, API, кастомные модули.",
            ],
        ],
    ],
];

$createdIds = [];
foreach ($defs as $code => $def) {
    $ibId = createIBlock($code, $def["NAME"], $type, "s1", [], $def["PROPS"]);
    if ($ibId) {
        $createdIds[$code] = $ibId;
        if (!empty($def["ELEMENTS"])) {
            foreach ($def["ELEMENTS"] as $el) {
                addElementIfNotExists($ibId, $el["CODE"], $el);
            }
        }
    }
}

// Save options for constants usage
foreach ($createdIds as $code => $id) {
    Option::set("main", "fast_iblock_" . $code, $id);
}

echo "Done\n";

