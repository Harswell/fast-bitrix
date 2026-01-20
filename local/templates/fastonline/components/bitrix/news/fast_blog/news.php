<?php
if (!defined("B_PROLOG_INCLUDED") || B_PROLOG_INCLUDED !== true) {
    die();
}
/** @var array $arParams */
/** @var array $arResult */
/** @global CMain $APPLICATION */
/** @global CUser $USER */
/** @global CDatabase $DB */
/** @var CBitrixComponentTemplate $this */
/** @var string $templateName */
/** @var string $templateFile */
/** @var string $templateFolder */
/** @var string $componentPath */
/** @var CBitrixComponent $component */
$this->setFrameMode(true);

// Вызываем news.list для получения данных
$APPLICATION->IncludeComponent(
    "bitrix:news.list",
    "fast_blog_list",
    array(
        "IBLOCK_TYPE" => $arParams["IBLOCK_TYPE"],
        "IBLOCK_ID" => $arParams["IBLOCK_ID"],
        "NEWS_COUNT" => $arParams["NEWS_COUNT"],
        "SORT_BY1" => $arParams["SORT_BY1"],
        "SORT_ORDER1" => $arParams["SORT_ORDER1"],
        "SORT_BY2" => $arParams["SORT_BY2"],
        "SORT_ORDER2" => $arParams["SORT_ORDER2"],
        "FIELD_CODE" => $arParams["LIST_FIELD_CODE"],
        "PROPERTY_CODE" => $arParams["LIST_PROPERTY_CODE"],
        "CHECK_DATES" => $arParams["CHECK_DATES"],
        "DETAIL_URL" => $arResult["FOLDER"].$arResult["URL_TEMPLATES"]["detail"],
        "SECTION_URL" => $arResult["FOLDER"].$arResult["URL_TEMPLATES"]["section"],
        "IBLOCK_URL" => $arResult["FOLDER"].$arResult["URL_TEMPLATES"]["news"],
        "CACHE_TYPE" => $arParams["CACHE_TYPE"],
        "CACHE_TIME" => $arParams["CACHE_TIME"],
        "CACHE_FILTER" => $arParams["CACHE_FILTER"],
        "CACHE_GROUPS" => $arParams["CACHE_GROUPS"],
        "PREVIEW_TRUNCATE_LEN" => $arParams["PREVIEW_TRUNCATE_LEN"],
        "ACTIVE_DATE_FORMAT" => $arParams["LIST_ACTIVE_DATE_FORMAT"],
        "SET_TITLE" => "N",
        "SET_STATUS_404" => "N",
        "INCLUDE_IBLOCK_INTO_CHAIN" => "N",
        "ADD_SECTIONS_CHAIN" => "N",
        "HIDE_LINK_WHEN_NO_DETAIL" => $arParams["HIDE_LINK_WHEN_NO_DETAIL"],
        "PARENT_SECTION" => "",
        "PARENT_SECTION_CODE" => "",
        "INCLUDE_SUBSECTIONS" => "Y",
        "DISPLAY_DATE" => $arParams["DISPLAY_DATE"],
        "DISPLAY_NAME" => $arParams["DISPLAY_NAME"],
        "DISPLAY_PICTURE" => $arParams["DISPLAY_PICTURE"],
        "DISPLAY_PREVIEW_TEXT" => $arParams["DISPLAY_PREVIEW_TEXT"],
        "PAGER_TEMPLATE" => $arParams["PAGER_TEMPLATE"],
        "DISPLAY_TOP_PAGER" => $arParams["DISPLAY_TOP_PAGER"],
        "DISPLAY_BOTTOM_PAGER" => $arParams["DISPLAY_BOTTOM_PAGER"],
        "PAGER_TITLE" => $arParams["PAGER_TITLE"],
        "PAGER_SHOW_ALWAYS" => $arParams["PAGER_SHOW_ALWAYS"],
        "PAGER_DESC_NUMBERING" => $arParams["PAGER_DESC_NUMBERING"],
        "PAGER_DESC_NUMBERING_CACHE_TIME" => $arParams["PAGER_DESC_NUMBERING_CACHE_TIME"],
        "PAGER_SHOW_ALL" => $arParams["PAGER_SHOW_ALL"],
    ),
    $component
);
return;

$this->addExternalCss($this->GetFolder() . "/style.css");
?>

<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600&display=swap" rel="stylesheet">

<div class="blog-page-wrapper">
    <div class="blog-container">
        <div class="blog-wrapper">
            <!-- Tabs -->
            <div class="blog-tabs">
                <button type="button" class="blog-tab active" data-category="Все">Все</button>
                <?php if (!empty($arResult["ALL_CATEGORIES"])): ?>
                    <?php foreach ($arResult["ALL_CATEGORIES"] as $cat): ?>
                        <?php if ($cat !== "Все"): ?>
                            <button type="button" class="blog-tab" data-category="<?= htmlspecialchars($cat) ?>">
                                <?= htmlspecialchars($cat) ?>
                            </button>
                        <?php endif; ?>
                    <?php endforeach; ?>
                <?php endif; ?>
            </div>

            <!-- Cards Grid -->
            <div class="blog-cards-grid">
                <?php 
                foreach ($arResult["ITEMS"] as $arItem): 
                ?>
                    <a href="<?= $arItem["DETAIL_PAGE_URL"] ?>" class="blog-card" data-category="<?= htmlspecialchars($arItem["FILTER_CATEGORY"] ?? "") ?>">
                        <div class="blog-card-image-wrapper">
                            <?php if (!empty($arItem["PREVIEW_PICTURE_SRC"])): ?>
                                <img src="<?= $arItem["PREVIEW_PICTURE_SRC"] ?>" alt="<?= htmlspecialchars($arItem["NAME"]) ?>" class="blog-card-image">
                            <?php endif; ?>
                        </div>
                        <div class="blog-card-content">
                            <div class="blog-card-header">
                                <div class="blog-card-meta">
                                    <span class="blog-card-category"><?= htmlspecialchars($arItem["CATEGORY"] ?? "Новости") ?></span>
                                    <span class="blog-card-date"><?= htmlspecialchars($arItem["FORMATTED_DATE"] ?? "") ?></span>
                                </div>
                                <h3 class="blog-card-title <?= !empty($arItem["IS_HIGHLIGHT"]) && $arItem["IS_HIGHLIGHT"] ? "highlight" : "" ?>"><?= htmlspecialchars(trim($arItem["NAME"])) ?></h3>
                            </div>
                        </div>
                        <div class="blog-card-time">
                            <img src="http://localhost:3845/assets/<?= !empty($arItem["IS_HIGHLIGHT"]) && $arItem["IS_HIGHLIGHT"] ? "79e21da3c189cb687dc32a14783138c29808b9d4.svg" : "7a2d4f1fb533232ea7f23b8639269593f814e30f.svg" ?>" alt="Time" class="blog-time-icon">
                            <span class="blog-time-text <?= !empty($arItem["IS_HIGHLIGHT"]) && $arItem["IS_HIGHLIGHT"] ? "highlight" : "" ?>">7 минут</span>
                        </div>
                    </a>
                <?php endforeach; ?>
            </div>

            <!-- Pagination Section -->
            <?php if (!empty($arResult["NAV_STRING"])): ?>
                <div class="blog-pagination-wrapper">
                    <?php if (!empty($arParams["SHOW_MORE_BUTTON"]) && $arParams["SHOW_MORE_BUTTON"] == "Y"): ?>
                        <button class="blog-show-more-btn" onclick="loadMore()">Показать еще +10</button>
                    <?php endif; ?>
                    <div class="blog-pagination">
                        <?= $arResult["NAV_STRING"] ?>
                    </div>
                </div>
            <?php endif; ?>
        </div>
    </div>
</div>

<script>
(function() {
    const tabs = document.querySelectorAll('.blog-tab');
    const cards = document.querySelectorAll('.blog-card');
    
    tabs.forEach(function(tab) {
        tab.addEventListener('click', function() {
            const selectedCategory = this.getAttribute('data-category');
            
            // Обновляем активную вкладку
            tabs.forEach(function(t) {
                t.classList.remove('active');
            });
            this.classList.add('active');
            
            // Фильтруем карточки
            cards.forEach(function(card) {
                const cardCategory = card.getAttribute('data-category');
                
                if (selectedCategory === 'Все' || cardCategory === selectedCategory) {
                    card.style.display = '';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
})();
</script>
