<?php
if (!defined("B_PROLOG_INCLUDED") || B_PROLOG_INCLUDED !== true) {
    die();
}

use Bitrix\Iblock\SectionTable;

if (empty($arResult["ITEMS"])) {
    return;
}

$sprite = "/assets/fastonline_static-main/docs/assets/sprite.svg";

// Названия разделов первого уровня по ID раздела элемента
$topSectionNames = [];
$sectionIds = [];
foreach ($arResult["ITEMS"] as $it) {
    if (!empty($it["IBLOCK_SECTION_ID"])) {
        $sectionIds[] = (int)$it["IBLOCK_SECTION_ID"];
    }
}
$sectionIds = array_unique(array_filter($sectionIds));
if ($sectionIds) {
    $sections = SectionTable::getList([
        "filter" => ["=ID" => $sectionIds, "=IBLOCK_ID" => (int)$arParams["IBLOCK_ID"]],
        "select" => ["ID", "IBLOCK_SECTION_ID", "NAME"],
    ])->fetchAll();
    $byId = [];
    foreach ($sections as $sec) {
        $byId[(int)$sec["ID"]] = $sec;
    }
    foreach ($byId as $id => $sec) {
        $parentId = $id;
        while (!empty($byId[$parentId]["IBLOCK_SECTION_ID"])) {
            $parentId = (int)$byId[$parentId]["IBLOCK_SECTION_ID"];
        }
        $topSectionNames[$id] = $byId[$parentId]["NAME"] ?? $sec["NAME"];
    }
}
?>
<section class="section triggered triggered--from-right mb-120 mbm-20">
    <div class="container">
        <div class="columns">
            <div class="columns__col--12">
                <div class="section__header section__header--centered mb-45 mbm-30">
                    <h2 class="title mb-20"><?= GetMessage("FAST_CATALOG_TITLE") ?: "Каталог"; ?></h2>
                    <div class="title__subtitle"><?= GetMessage("FAST_CATALOG_SUBTITLE") ?: "Ознакомьтесь с самыми популярными шаблонами веб-сайтов недели. Они стоят вашего внимания"; ?></div>
                </div>
            </div>
            <?php foreach ($arResult["ITEMS"] as $item): ?>
                <?php
                $priceRow = null;
                if (!empty($item["ITEM_PRICES"])) {
                    $priceRow = $item["ITEM_PRICES"][0];
                } elseif (!empty($item["MIN_PRICE"])) {
                    $priceRow = $item["MIN_PRICE"];
                } elseif (!empty($item["PRICES"])) {
                    $priceRow = reset($item["PRICES"]);
                }
                $priceNew = $priceRow["PRINT_PRICE"] ?? $priceRow["PRINT_DISCOUNT_VALUE"] ?? "";
                $priceOld = !empty($priceRow["PRINT_BASE_PRICE"]) && $priceRow["PRINT_BASE_PRICE"] !== $priceNew
                    ? $priceRow["PRINT_BASE_PRICE"] : "";
                $props = $item["PROPERTIES"];
                $category = $props["CATEGORY"]["VALUE"] ?? "";
                $platformLogo = null;
                if (!empty($props["LOGO"]["VALUE"])) {
                    $platformLogo = CFile::GetFileArray($props["LOGO"]["VALUE"]);
                }
                $pictureSrc = $item["PREVIEW_PICTURE"]["SRC"] ?: ($item["DETAIL_PICTURE"]["SRC"] ?? "/assets/fastonline_static-main/docs/assets/images/card-img-1.jpg");
                $sectionName = "";
                if (!empty($item["IBLOCK_SECTION_ID"])) {
                    $sectionName = $topSectionNames[(int)$item["IBLOCK_SECTION_ID"]] ?? "";
                }
                ?>
                <div class="columns__col--6 columns__col-mob--12">
                    <div class="card card-prod card-prod--big" tabindex="0">
                        <div class="card-prod__top card-prod__top--colored">
                            <button class="card-prod__button-fav" type="button" data-fav="">
                                <svg><use xlink:href="<?= $sprite ?>#icon-fav"></use></svg>
                            </button>
                            <picture class="card-prod__picture card-prod__picture--big">
                                <img src="<?= $pictureSrc ?>" alt="<?= $item["NAME"] ?>">
                            </picture>
                            <?php if ($platformLogo && !empty($platformLogo["SRC"])): ?>
                                <div class="card-prod__platform">
                                    <img src="<?= $platformLogo["SRC"] ?>" alt="platform">
                                </div>
                            <?php endif; ?>
                        </div>
                        <div class="card-prod__bottom">
                            <div class="card-prod__specific card-prod__bottom-block">
                                <?php if ($sectionName): ?>
                                    <p class="card-prod__specific-text"><?= $sectionName ?></p>
                                <?php endif; ?>
                            </div>
                            <div class="card__text-bold card-prod__title"><?= $item["NAME"] ?></div>
                            <div class="card-prod__info card-prod__bottom-block">
                                <?php if ($priceNew): ?>
                                    <div class="card-prod__price"><?= $priceNew ?></div>
                                <?php endif; ?>
                                <?php if ($platformLogo && !empty($platformLogo["SRC"])): ?>
                                    <picture class="card-prod__info-logo">
                                        <img src="<?= $platformLogo["SRC"] ?>" alt="logo">
                                    </picture>
                                <?php endif; ?>
                            </div>
                            <a class="button button--light button--wide card-prod__button-mob" href="<?= $item["DETAIL_PAGE_URL"] ?>"><?= GetMessage("FAST_CATALOG_BTN") ?: "Подробнее"; ?></a>
                        </div>
                        <div class="card-prod__overflow">
                            <div class="card-prod__overflow-wrap">
                                <a class="button button--fill-second card-prod__button" href="<?= $item["DETAIL_PAGE_URL"] ?>"><?= GetMessage("FAST_CATALOG_BTN") ?: "Подробнее"; ?></a>
                                <a class="button button--fill card-prod__button" href="<?= $item["DETAIL_PAGE_URL"] ?>">
                                    <span><?= GetMessage("FAST_CATALOG_DEMO") ?: "Демо"; ?></span>
                                    <svg><use xlink:href="<?= $sprite ?>#icon-four-arrows"></use></svg>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            <?php endforeach; ?>
            <div class="columns__col--12">
                <a href="/catalog/" class="button button--fill button--mob-wide button--hover-rotate centered">
                    <span><?= GetMessage("FAST_CATALOG_ALL") ?: "Смотреть весь каталог"; ?></span>
                    <svg class="button__icon button__icon--arrow">
                        <use xlink:href="<?= $sprite ?>#icon-arrow"></use>
                    </svg>
                </a>
            </div>
        </div>
    </div>
</section>