<?
define("HIDE_SIDEBAR", true);
require($_SERVER["DOCUMENT_ROOT"]."/bitrix/header.php");
?>
<?php
// Роутинг: проверяем, есть ли в URL код/ID подраздела
$requestUri = $_SERVER["REQUEST_URI"];
$catalogPath = "/catalog/";
$hasSectionInUrl = false;

// Извлекаем сегмент пути после /catalog/
if (strpos($requestUri, $catalogPath) === 0) {
    $pathAfterCatalog = substr($requestUri, strlen($catalogPath));
    $pathParts = array_filter(explode("/", trim($pathAfterCatalog, "/")));
    
    // Исключаем служебные файлы и пустые сегменты
    $excludedFiles = ["index.php", "section.php", "detail.php"];
    
    // Если есть первый сегмент пути и это не служебный файл - это код/ID подраздела
    if (!empty($pathParts[0]) && !in_array($pathParts[0], $excludedFiles)) {
        $hasSectionInUrl = true;
    }
}

// Если в URL есть код/ID подраздела, показываем страницу подраздела
if ($hasSectionInUrl) {
    require($_SERVER["DOCUMENT_ROOT"] . "/catalog/section.php");
    require($_SERVER["DOCUMENT_ROOT"] . "/bitrix/footer.php");
    return;
}

// Иначе показываем список разделов
$APPLICATION->SetTitle("Каталог шаблонов");
?>
<section class="section mt-30 mb-30 mtm-15 mbm-20">
    <div class="container">
        <?php $APPLICATION->IncludeComponent("bitrix:breadcrumb", "fast_breadcrumb", [
            "START_FROM" => "0",
            "PATH" => "",
            "SITE_ID" => SITE_ID
        ]); ?>
    </div>
</section>
<section class="section">
    <div class="section__header mb-50 mbm-20">
        <div class="container">
            <h1 class="title">Каталог шаблонов</h1>
        </div>
    </div>
    <?php
    $APPLICATION->IncludeComponent(
        "bitrix:catalog.section.list",
        "fast_catalog_list",
        array(
            "IBLOCK_TYPE" => "catalog",
            "IBLOCK_ID" => ID_CATALOG,
            "CACHE_TYPE" => "A",
            "CACHE_TIME" => "36000000",
            "CACHE_GROUPS" => "Y",
            "COUNT_ELEMENTS" => "Y",
            "TOP_DEPTH" => "2", // Получаем разделы первого и второго уровня
            "SECTION_URL" => "/catalog/#SECTION_CODE#/",
            "VIEW_MODE" => "TILE",
            "SHOW_PARENT_NAME" => "N",
            "HIDE_SECTION_NAME" => "N",
            "ADD_SECTIONS_CHAIN" => "Y"
        ),
        false
    );
    ?>
</section>
<?require($_SERVER["DOCUMENT_ROOT"]."/bitrix/footer.php");?>
