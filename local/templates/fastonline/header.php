<?php
if (!defined("B_PROLOG_INCLUDED") || B_PROLOG_INCLUDED !== true) {
    die();
}
IncludeTemplateLangFile(__FILE__);
?>
<!DOCTYPE html>
<html lang="<?= LANGUAGE_ID ?>">
<head>
    <?php $APPLICATION->ShowHead(); ?>
<?php
$assetBase = "/assets/fastonline_static-main/docs/assets";
$sprite = $assetBase . "/sprite.svg";
?>
    <link rel="stylesheet" href="/assets/fastonline_static-main/docs/css/main.css">
    <script src="/assets/fastonline_static-main/docs/js/bundle.js" defer></script>
    <link rel="apple-touch-icon" sizes="180x180" href="<?= $assetBase ?>/favicon/apple-touch-icon.png">
    <link rel="icon" type="image/png" sizes="32x32" href="<?= $assetBase ?>/favicon/favicon-32x32.png">
    <link rel="icon" type="image/png" sizes="194x194" href="<?= $assetBase ?>/favicon/favicon-194x194.png">
    <link rel="icon" type="image/png" sizes="192x192" href="<?= $assetBase ?>/favicon/android-chrome-192x192.png">
    <link rel="icon" type="image/png" sizes="16x16" href="<?= $assetBase ?>/favicon/favicon-16x16.png">
    <link rel="manifest" href="<?= $assetBase ?>/favicon/site.webmanifest">
    <link rel="mask-icon" href="<?= $assetBase ?>/favicon/safari-pinned-tab.svg" color="#5bbad5">
    <meta name="msapplication-TileColor" content="#ffffff">
    <meta name="msapplication-TileImage" content="<?= $assetBase ?>/favicon/mstile-144x144.png">
    <meta name="theme-color" content="#ffffff">
    <title><?php $APPLICATION->ShowTitle(); ?></title>
</head>
<body class="body">

<div class="main-container">
    <header class="header">
    <div id="panel"><?php $APPLICATION->ShowPanel(); ?></div>
        <div class="container">
            <div class="header__block header__top">
                <a class="logo header__logo" href="<?= SITE_DIR ?>">
                    <?php $APPLICATION->IncludeComponent(
                        "bitrix:main.include",
                        "",
                        [
                            "AREA_FILE_SHOW" => "file",
                            "PATH" => SITE_DIR . "include/logo.php",
                        ],
                        false,
                        ["HIDE_ICONS" => "Y"]
                    ); ?>
                </a>

                <div class="search header__search mob-hidden">
                    <?php $APPLICATION->IncludeComponent(
                        "bitrix:search.title",
                        "fast_header",
                        [
                            "NUM_CATEGORIES" => "1",
                            "TOP_COUNT" => "5",
                            "CHECK_DATES" => "N",
                            "SHOW_OTHERS" => "N",
                            "PAGE" => "/catalog/",
                            "CATEGORY_0" => ["iblock_catalog"],
                            "CATEGORY_0_iblock_catalog" => ["all"],
                            "SHOW_INPUT" => "Y",
                            "INPUT_ID" => "title-search-input",
                            "CONTAINER_ID" => "search",
                            "PRICE_CODE" => ["BASE"],
                        ],
                        false
                    ); ?>
                </div>

                <div class="header__callback">
                    <div class="header__callback-link">
                        <a class="header__callback-text" href="tel:<?php $APPLICATION->IncludeComponent(
                            "bitrix:main.include",
                            "",
                            ["AREA_FILE_SHOW" => "file", "PATH" => SITE_DIR . "include/telephone_plain.php"],
                            false,
                            ["HIDE_ICONS" => "Y"]
                        ); ?>">
                            <?php $APPLICATION->IncludeComponent(
                                "bitrix:main.include",
                                "",
                                ["AREA_FILE_SHOW" => "file", "PATH" => SITE_DIR . "include/telephone.php"],
                                false,
                                ["HIDE_ICONS" => "Y"]
                            ); ?>
                        </a>
                        <a class="header__callback-text-underline" data-fancybox href="#modalCallback">
                            <?php $APPLICATION->IncludeComponent(
                                "bitrix:main.include",
                                "",
                                ["AREA_FILE_SHOW" => "file", "PATH" => SITE_DIR . "include/cta_callback.php"],
                                false,
                                ["HIDE_ICONS" => "Y"]
                            ); ?>
                        </a>
                    </div>
                </div>

                <div class="header__toolbar">
                    <a class="header__toolbar-link" href="#">
                        <svg class="header__toolbar-icon">
                            <use xlink:href="<?= $sprite ?>#icon-fav"></use>
                        </svg>
                    </a>
                    <div class="search header__search only-mobile">
                        <?php $APPLICATION->IncludeComponent(
                            "bitrix:search.title",
                            "fast_header_mobile",
                            [
                                "NUM_CATEGORIES" => "1",
                                "TOP_COUNT" => "5",
                                "CHECK_DATES" => "N",
                                "SHOW_OTHERS" => "N",
                                "PAGE" => "/catalog/",
                                "CATEGORY_0" => ["iblock_catalog"],
                                "CATEGORY_0_iblock_catalog" => ["all"],
                                "SHOW_INPUT" => "Y",
                                "INPUT_ID" => "title-search-input-mobile",
                                "CONTAINER_ID" => "search-mobile",
                                "PRICE_CODE" => ["BASE"],
                            ],
                            false
                        ); ?>
                    </div>
                    <a class="header__toolbar-link cart" href="/personal/cart/">
                        <?php $APPLICATION->IncludeComponent(
                            "bitrix:sale.basket.basket.line",
                            "fast_header_cart",
                            [
                                "PATH_TO_BASKET" => "/personal/cart/",
                                "PATH_TO_PERSONAL" => "/personal/",
                                "SHOW_PERSONAL_LINK" => "N",
                                "SHOW_NUM_PRODUCTS" => "Y",
                                "SHOW_TOTAL_PRICE" => "Y",
                                "SHOW_PRODUCTS" => "N",
                                "POSITION_FIXED" => "N",
                                "SHOW_AUTHOR" => "Y",
                                "PATH_TO_REGISTER" => "/login/",
                                "PATH_TO_PROFILE" => "/personal/",
                            ],
                            false
                        ); ?>
                    </a>
                </div>

                <div class="header__account">
                    <a class="button--light header__account-link" href="/login/">
                        <span><?= GetMessage("FAST_HEADER_LOGIN") ?: "Войти"; ?></span>
                        <svg class="header__account-icon">
                            <use xlink:href="<?= $sprite ?>#icon-enter"></use>
                        </svg>
                    </a>
                </div>

                <div class="header__menu-btn" data-toggle-menu>
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
            </div>

            <div class="header__block header__bottom menu-mobile" data-mobile-menu>
                <?php $APPLICATION->IncludeComponent(
                    "bitrix:menu",
                    "fast_top_mobile",
                    [
                        "ROOT_MENU_TYPE" => "top",
                        "MAX_LEVEL" => "1",
                        "MENU_CACHE_TYPE" => "A",
                        "MENU_CACHE_TIME" => "36000000",
                        "MENU_CACHE_USE_GROUPS" => "Y",
                        "USE_EXT" => "Y",
                        "DELAY" => "N",
                        "ALLOW_MULTI_SELECT" => "N",
                        "MENU_CACHE_GET_VARS" => [],
                    ],
                    false
                ); ?>
            </div>
        </div>
    </header>
    <main class="main">

