<?php
if (!defined("B_PROLOG_INCLUDED") || B_PROLOG_INCLUDED !== true) {
    die();
}

use Bitrix\Main\Loader;
use Bitrix\Iblock\Component\Tools as IblockTools;
use CIBlockFindTools;
use CIBlockSection;

// Определяем код раздела из текущего URL
$requestUri = $_SERVER["REQUEST_URI"] ?? "";
$catalogPath = "/catalog/";
$sectionCodePath = "";

if (strpos($requestUri, $catalogPath) === 0) {
    $sectionCodePath = trim(substr($requestUri, strlen($catalogPath)), "/");
}

// Если код раздела не найден — отдаём 404
if ($sectionCodePath === "" || !Loader::includeModule("iblock")) {
    IblockTools::process404("", true, true, true, false);
    return;
}

$sectionCode = basename($sectionCodePath);
$sectionId = CIBlockFindTools::GetSectionID(false, $sectionCode, $sectionCodePath, ID_CATALOG);

if (!$sectionId) {
    IblockTools::process404("", true, true, true, false);
    return;
}

// Подтянем название раздела для заголовка страницы
$sectionRow = CIBlockSection::GetList(
    [],
    ["ID" => $sectionId, "IBLOCK_ID" => ID_CATALOG],
    false,
    ["ID", "NAME"]
)->GetNext();

if ($sectionRow && !empty($sectionRow["NAME"])) {
    $APPLICATION->SetTitle($sectionRow["NAME"]);
}

// Хлебные крошки
$APPLICATION->IncludeComponent("bitrix:breadcrumb", "fast_breadcrumb", [
    "START_FROM" => "0",
    "PATH" => "",
    "SITE_ID" => SITE_ID
]);

// Список элементов выбранного раздела
$APPLICATION->IncludeComponent(
    "bitrix:catalog.section",
    "fast_catalog_category",
    [
        "IBLOCK_TYPE" => "catalog",
        "IBLOCK_ID" => ID_CATALOG,
        "SECTION_ID" => $sectionId,
        "SECTION_CODE" => $sectionCode,
        "SECTION_CODE_PATH" => $sectionCodePath,
        "SECTION_USER_FIELDS" => [],
        "PAGE_ELEMENT_COUNT" => "12",
        "LINE_ELEMENT_COUNT" => "4",
        "PRICE_CODE" => ["BASE"],
        "SHOW_OLD_PRICE" => "Y",
        "SHOW_DISCOUNT_PERCENT" => "Y",
        "PRODUCT_DISPLAY_MODE" => "Y",
        "ADD_PROPERTIES_TO_BASKET" => "Y",
        "FILTER_NAME" => "",
        "INCLUDE_SUBSECTIONS" => "Y",
        "SHOW_ALL_WO_SECTION" => "N",
        "CUSTOM_FILTER" => "{\"CLASS_ID\":\"CondGroup\",\"DATA\":{\"All\":\"AND\",\"True\":\"True\"},\"CHILDREN\":[]}",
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
        "AJAX_OPTION_ADDITIONAL" => "",
        "CACHE_TYPE" => "A",
        "CACHE_TIME" => "36000000",
        "CACHE_GROUPS" => "Y",
        "CACHE_FILTER" => "N",
        "SET_TITLE" => "Y",
        "SET_BROWSER_TITLE" => "Y",
        "BROWSER_TITLE" => "-",
        "SET_META_KEYWORDS" => "Y",
        "META_KEYWORDS" => "-",
        "SET_META_DESCRIPTION" => "Y",
        "META_DESCRIPTION" => "-",
        "SET_LAST_MODIFIED" => "N",
        "USE_MAIN_ELEMENT_SECTION" => "Y",
        "ADD_SECTIONS_CHAIN" => "Y",
        "PAGER_TEMPLATE" => ".default",
        "DISPLAY_TOP_PAGER" => "N",
        "DISPLAY_BOTTOM_PAGER" => "Y",
        "PAGER_TITLE" => "Шаблоны",
        "PAGER_SHOW_ALWAYS" => "N",
        "PAGER_DESC_NUMBERING" => "N",
        "PAGER_DESC_NUMBERING_CACHE_TIME" => "36000",
        "PAGER_SHOW_ALL" => "N",
        "PAGER_BASE_LINK_ENABLE" => "N",
        "SET_STATUS_404" => "Y",
        "SHOW_404" => "Y",
        "MESSAGE_404" => "",
        "COMPATIBLE_MODE" => "N",
        "DISABLE_INIT_JS_IN_COMPONENT" => "N"
    ],
    false
);

