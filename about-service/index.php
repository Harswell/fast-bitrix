<?php
require($_SERVER["DOCUMENT_ROOT"]."/bitrix/header.php");
$APPLICATION->SetTitle("О сервисе");
$APPLICATION->SetPageProperty("description", "О нашем сервисе и команде");
?>
<section class="section mt-30 mb-30 mtm-15 mbm-20">
    <div class="container">
        <?php $APPLICATION->IncludeComponent(
            "bitrix:breadcrumb",
            "fast_breadcrumb",
            [
                "START_FROM" => "0",
                "PATH" => "",
                "SITE_ID" => "s1"
            ],
            false
        ); ?>
    </div>
</section>
<section class="section mb-70 mbm-0">
    <div class="section__header mb-50 mbm-40">
        <div class="container">
            <h1 class="title title--preview">
                Ваш
                <span>надежный партнер</span>
                в цифровом мире
            </h1>
        </div>
    </div>
</section>
<?php
// Секция с миссией
$APPLICATION->IncludeComponent(
    "bitrix:main.include",
    "",
    [
        "AREA_FILE_SHOW" => "file",
        "PATH" => SITE_DIR . "include/about_mission.php",
    ],
    false,
    ["HIDE_ICONS" => "Y"]
); ?>
<?php
// Секция с услугами и статистикой
$APPLICATION->IncludeComponent(
    "bitrix:news.list",
    "fast_about_services_full",
    [
        "IBLOCK_ID" => ID_SERVICES,
        "IBLOCK_TYPE" => "fast_content",
        "NEWS_COUNT" => "2",
        "SORT_BY1" => "SORT",
        "SORT_ORDER1" => "ASC",
        "FIELD_CODE" => ["NAME", "PREVIEW_TEXT", "PREVIEW_PICTURE"],
        "CHECK_DATES" => "Y",
        "CACHE_TYPE" => "A",
        "CACHE_TIME" => "36000000",
        "SET_TITLE" => "N",
        "SECTION_TITLE" => "Наши услуги охватывают не только предоставление готовых решений для интернет-магазинов и веб-сайтов",
        "STATS" => [
            ["title" => "2.3м", "description" => "Скачиваний"],
            ["title" => "4.9", "description" => "Рейтинг"]
        ],
    ],
    false
); ?>
<?php
// Баннер с полной картинкой
$APPLICATION->IncludeComponent(
    "bitrix:news.list",
    "fast_banner",
    [
        "IBLOCK_ID" => ID_PROMO, // Можно использовать инфоблок для баннеров или создать отдельный
        "IBLOCK_TYPE" => "fast_content",
        "NEWS_COUNT" => "1",
        "SORT_BY1" => "SORT",
        "SORT_ORDER1" => "ASC",
        "FIELD_CODE" => ["NAME", "PREVIEW_PICTURE", "DETAIL_PICTURE"],
        "CHECK_DATES" => "Y",
        "CACHE_TYPE" => "A",
        "CACHE_TIME" => "36000000",
        "SET_TITLE" => "N",
        "DEFAULT_IMAGE" => "/assets/fastonline_static-main/docs/assets/images/about-img-2.jpg",
        "DEFAULT_ALT" => "",
    ],
    false
); ?>
<section class="section mb-190 mbm-100">
    <div class="container">
        <div class="section__header section__header--centered mb-50 mbm-20">
            <div class="container">
                <p class="title__subtitle title__subtitle--medium title--accent mb-10 center">Подзаголовок</p>
                <h1 class="title title--medium center">Предлагаем<br/> крутые продукты</h1>
            </div>
        </div>
        <?php
        // Портфолио из каталога
        $APPLICATION->IncludeComponent(
            "bitrix:catalog.section",
            "fast_portfolio",
            [
                "IBLOCK_TYPE" => "catalog",
                "IBLOCK_ID" => ID_CATALOG,
                "SECTION_ID" => "",
                "SECTION_CODE" => "",
                "SECTION_USER_FIELDS" => [],
                "PAGE_ELEMENT_COUNT" => "6",
                "LINE_ELEMENT_COUNT" => "3",
                "PRICE_CODE" => ["BASE"],
                "SHOW_OLD_PRICE" => "Y",
                "SHOW_DISCOUNT_PERCENT" => "Y",
                "PRODUCT_DISPLAY_MODE" => "Y",
                "ADD_PROPERTIES_TO_BASKET" => "Y",
                "FILTER_NAME" => "",
                "INCLUDE_SUBSECTIONS" => "Y",
                "SHOW_ALL_WO_SECTION" => "Y",
                "HIDE_NOT_AVAILABLE" => "N",
                "HIDE_NOT_AVAILABLE_OFFERS" => "N",
                "ELEMENT_SORT_FIELD" => "sort",
                "ELEMENT_SORT_ORDER" => "asc",
                "ELEMENT_SORT_FIELD2" => "id",
                "ELEMENT_SORT_ORDER2" => "desc",
                "BACKGROUND_IMAGE" => "-",
                "SECTION_URL" => "/catalog/#SECTION_CODE_PATH#/",
                "DETAIL_URL" => "/catalog/#SECTION_CODE_PATH#/#ELEMENT_CODE#/",
                "SECTION_ID_VARIABLE" => "SECTION_ID",
                "SEF_MODE" => "N",
                "AJAX_MODE" => "N",
                "AJAX_OPTION_JUMP" => "N",
                "AJAX_OPTION_STYLE" => "Y",
                "AJAX_OPTION_HISTORY" => "N",
                "CACHE_TYPE" => "A",
                "CACHE_TIME" => "36000000",
                "CACHE_GROUPS" => "Y",
                "CACHE_FILTER" => "N",
                "SET_TITLE" => "N",
                "SET_BROWSER_TITLE" => "N",
                "BROWSER_TITLE" => "-",
                "SET_META_KEYWORDS" => "N",
                "META_KEYWORDS" => "-",
                "SET_META_DESCRIPTION" => "N",
                "META_DESCRIPTION" => "-",
                "SET_LAST_MODIFIED" => "N",
                "USE_MAIN_ELEMENT_SECTION" => "Y",
                "ADD_SECTIONS_CHAIN" => "N",
                "DISPLAY_TOP_PAGER" => "N",
                "DISPLAY_BOTTOM_PAGER" => "N",
                "PAGER_SHOW_ALWAYS" => "N",
                "SET_STATUS_404" => "N",
                "SHOW_404" => "N",
                "MESSAGE_404" => "",
                "COMPATIBLE_MODE" => "N",
                "DISABLE_INIT_JS_IN_COMPONENT" => "N"
            ],
            false
        ); ?>
    </div>
</section>
<?php
// Секция с описанием работы сервиса
$APPLICATION->IncludeComponent(
    "bitrix:main.include",
    "",
    [
        "AREA_FILE_SHOW" => "file",
        "PATH" => SITE_DIR . "include/about_work_description.php",
    ],
    false,
    ["HIDE_ICONS" => "Y"]
); ?>
<?php require($_SERVER["DOCUMENT_ROOT"]."/bitrix/footer.php"); ?>
