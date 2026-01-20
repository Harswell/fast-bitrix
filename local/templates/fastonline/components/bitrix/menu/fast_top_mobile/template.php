<?php
if (!defined("B_PROLOG_INCLUDED") || B_PROLOG_INCLUDED !== true) {
    die();
}
$sprite = "/assets/fastonline_static-main/docs/assets/sprite.svg";
$isFirst = true;
?>
<nav class="nav header__nav menu-mobile__nav">
    <ul class="nav__list menu-mobile__list">
        <?php 
        // Фильтруем служебные ключи (menuDir, menuType и т.д.)
        $menuItems = array_filter($arResult, function($key) {
            return is_numeric($key);
        }, ARRAY_FILTER_USE_KEY);
        
        foreach ($menuItems as $item): 
            if (!isset($item["TEXT"]) || !isset($item["LINK"])) {
                continue;
            }
        ?>
            <li>
                <a class="nav__link menu-mobile__link <?= $isFirst ? "nav__link--accent" : "" ?> <?= !empty($item["SELECTED"]) ? "active" : "" ?>" href="<?= htmlspecialchars($item["LINK"]) ?>">
                    <?php if ($isFirst): ?>
                        <div class="nav__link-icon burger tab-hidden">
                            <span></span>
                            <span></span>
                            <span></span>
                        </div>
                    <?php endif; ?>
                    <span><?= htmlspecialchars($item["TEXT"]) ?></span>
                </a>
                <svg class="menu-mobile__link-icon">
                    <use xlink:href="<?= $sprite ?>#icon-arrow-extra-min"></use>
                </svg>
            </li>
            <?php $isFirst = false; ?>
        <?php endforeach; ?>
    </ul>
    <div class="menu-mobile__nav-bottom">
        <div class="header__account header__account--mobile">
            <a class="header__account-link" href="/login/">
                <span><?= GetMessage("FAST_HEADER_LOGIN") ?: "Войти"; ?></span>
                <svg class="header__account-icon">
                    <use xlink:href="<?= $sprite ?>#icon-enter"></use>
                </svg>
            </a>
        </div>
        <div class="header__callback header__callback--mobile">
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
    </div>
</nav>
