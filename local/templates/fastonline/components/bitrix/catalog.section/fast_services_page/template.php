<?php
if (!defined("B_PROLOG_INCLUDED") || B_PROLOG_INCLUDED !== true) die();

use Bitrix\Main\Loader;

if (!Loader::includeModule("iblock")) {
    return;
}

$sprite = "/assets/fastonline_static-main/docs/assets/sprite.svg";
$iblockId = (int)$arParams["IBLOCK_ID"];

// Секции первого уровня для фильтра
$sections = [];
$totalCnt = 0;
$currentSectionId = (int)$arParams["SECTION_ID"];
$currentSectionCode = $arParams["SECTION_CODE"] ?? "";

$secRes = CIBlockSection::GetList(
    ["SORT" => "ASC", "NAME" => "ASC"],
    ["IBLOCK_ID" => $iblockId, "DEPTH_LEVEL" => 1, "ACTIVE" => "Y"],
    true,
    ["ID", "NAME", "CODE", "ELEMENT_CNT"]
);
while ($sec = $secRes->GetNext()) {
    $sections[] = $sec;
    $totalCnt += (int)$sec["ELEMENT_CNT"];
    if ($currentSectionId === 0 && $currentSectionCode && $currentSectionCode === $sec["CODE"]) {
        $currentSectionId = (int)$sec["ID"];
    }
}

$currentName = "";
foreach ($sections as $s) {
    if ((int)$s["ID"] === $currentSectionId) {
        $currentName = $s["NAME"];
        break;
    }
}

// Построение ссылок фильтра
$buildLink = function ($sec = null) {
    if (!$sec) {
        return "/services/";
    }
    if (!empty($sec["CODE"])) {
        return "/services/?SECTION_CODE=" . urlencode($sec["CODE"]);
    }
    return "/services/?SECTION_ID=" . (int)$sec["ID"];
};

$nav = $arResult["NAV_RESULT"] ?? null;
$hasNext = $nav && $nav->NavPageNomer < $nav->NavPageCount;
$nextLink = $hasNext ? $nav->sUrlPath . "?PAGEN_" . $nav->NavNum . "=" . ($nav->NavPageNomer + 1) : "";
?>

<section class="section">
    <div class="section__header mb-50 mbm-20">
        <div class="container">
            <h1 class="title"><?= GetMessage("FAST_SERVICES_TITLE") ?: "Услуги"; ?></h1>
        </div>
    </div>
    <div class="section--color section--full-height pt-80 pb-120 ptm-20 pbm-30">
        <div class="block-sort" data-sort-list>
            <div class="container">
                <div class="block-sort__dropdown" data-select>
                    <button class="block-sort__dropdown-button" type="button" data-select-btn>
                        <span><?= $currentName ?: (GetMessage("FAST_SERVICES_FILTER_ALL") ?: "Все"); ?></span>
                    </button>
                    <svg class="block-sort__dropdown-icon">
                        <use xlink:href="<?= $sprite ?>#icon-pagination"></use>
                    </svg>
                    <ul class="block-sort__list services-sort" data-select-list>
                        <li class="block-sort__list-item services-sort__btn <?= $currentSectionId ? "" : "active" ?>">
                            <a class="block-sort__list-link" href="<?= $buildLink() ?>">
                                <?= (GetMessage("FAST_SERVICES_FILTER_ALL") ?: "Все") . " " . $totalCnt; ?>
                            </a>
                        </li>
                        <?php foreach ($sections as $sec): ?>
                            <li class="block-sort__list-item services-sort__btn <?= ((int)$sec["ID"] === $currentSectionId) ? "active" : "" ?>">
                                <a class="block-sort__list-link" href="<?= $buildLink($sec) ?>">
                                    <?= $sec["NAME"] ?> <?= (int)$sec["ELEMENT_CNT"] ?>
                                </a>
                            </li>
                        <?php endforeach; ?>
                    </ul>
                    <input class="block-sort__dropdown-input" type="text" name="select-category" value="" data-select-input />
                </div>

                <div class="block-sort-grid mb-60 mbm-20">
                    <?php if (!empty($arResult["ITEMS"])): ?>
                        <?php foreach ($arResult["ITEMS"] as $item):
                            $props = $item["PROPERTIES"];
                            $btnText = $props["BTN_TEXT"]["VALUE"] ?? (GetMessage("FAST_SERVICES_BTN") ?: "Оставить заявку");
                            $btnLink = $props["BTN_LINK"]["VALUE"] ?? $item["DETAIL_PAGE_URL"] ?? "#";
                            $price = $props["PRICE"]["VALUE"] ?? "";
                            ?>
                            <div class="block-sort-grid__item">
                                <div class="card card-srv">
                                    <div class="card-srv__top">
                                        <div class="card__text-bold"><?= $item["NAME"] ?></div>
                                        <?php if (!empty($item["PREVIEW_TEXT"])): ?>
                                            <div class="editor card-srv__text">
                                                <p><?= $item["PREVIEW_TEXT"] ?></p>
                                            </div>
                                        <?php endif; ?>
                                    </div>
                                    <div class="card-srv__bottom">
                                        <?php if (!empty($price)): ?>
                                            <div class="card__text-bold"><?= $price ?></div>
                                        <?php endif; ?>
                                        <a class="button button--light card-srv__button" href="<?= $btnLink ?>">
                                            <?= $btnText ?>
                                        </a>
                                    </div>
                                </div>
                            </div>
                        <?php endforeach; ?>
                    <?php else: ?>
                        <div class="block-sort-grid__item">
                            <div class="card card-srv">
                                <div class="card-srv__top">
                                    <div class="card__text-bold"><?= GetMessage("FAST_SERVICES_EMPTY") ?: "Нет услуг в выбранном разделе."; ?></div>
                                </div>
                            </div>
                        </div>
                    <?php endif; ?>
                </div>

                <?php if ($hasNext): ?>
                    <a class="button button--fill centered mb-60 mbm-0" href="<?= $nextLink ?>">
                        <?= GetMessage("FAST_SERVICES_SHOW_MORE") ?: "Показать еще +10"; ?>
                    </a>
                <?php endif; ?>

                <?php if ($nav): ?>
                    <div class="mob-hidden">
                        <nav class="pagination centered">
                            <?php
                            $currentPage = (int)$nav->NavPageNomer;
                            $pageCount = (int)$nav->NavPageCount;
                            $pageParam = "PAGEN_" . $nav->NavNum;
                            $baseLink = strtok($nav->sUrlPath, "?");
                            $buildPageLink = function($page) use ($baseLink, $pageParam) {
                                return $baseLink . "?" . $pageParam . "=" . $page;
                            };
                            ?>
                            <?php if ($currentPage > 1): ?>
                                <a class="pagination__item pagination__btn pagination__btn-prev" href="<?= $buildPageLink($currentPage - 1) ?>">
                                    <svg><use xlink:href="<?= $sprite ?>#icon-pagination"></use></svg>
                                </a>
                            <?php endif; ?>
                            <?php for ($p = max(1, $currentPage - 2); $p <= min($pageCount, $currentPage + 2); $p++): ?>
                                <a class="pagination__item <?= $p === $currentPage ? "active" : "" ?>" href="<?= $buildPageLink($p) ?>"><?= $p ?></a>
                            <?php endfor; ?>
                            <?php if ($currentPage < $pageCount): ?>
                                <span class="pagination__item">...</span>
                                <a class="pagination__item" href="<?= $buildPageLink($pageCount) ?>"><?= $pageCount ?></a>
                                <a class="pagination__item pagination__btn pagination__btn-next" href="<?= $buildPageLink($currentPage + 1) ?>">
                                    <svg><use xlink:href="<?= $sprite ?>#icon-pagination"></use></svg>
                                </a>
                            <?php endif; ?>
                        </nav>
                    </div>
                <?php endif; ?>

            </div>
        </div>
    </div>
</section>

