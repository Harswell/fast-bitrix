<?php
if (!defined("B_PROLOG_INCLUDED") || B_PROLOG_INCLUDED !== true) die();

/** @var array $arParams */
/** @var array $arResult */
/** @var CBitrixComponentTemplate $this */

$this->addExternalCss($this->GetFolder() . "/style.css");
?>


<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600&display=swap" rel="stylesheet">

<div class="news-detail-wrapper">

    <div class="news-detail-container">
        <!-- Заголовок -->
        <?php if (!empty($arResult["NAME"])): ?>
            <h1 class="news-detail-title"><?= htmlspecialchars($arResult["NAME"]) ?></h1>
        <?php endif; ?>
        
        <!-- Основной контент -->
        <div class="news-detail-content-wrapper">
            <!-- Левая колонка - контент -->
            <div class="news-detail-content">
                <!-- Первый блок - DETAIL_TEXT -->
                <?php if (!empty($arResult["DETAIL_TEXT"]) || !empty($arResult["DETAIL_PICTURE_SRC"])): ?>
                    <div class="news-detail-block news-detail-block-intro">
                        <?php if (!empty($arResult["DETAIL_TEXT"])): ?>
                            <div class="news-detail-intro-content">
                                <div class="news-detail-intro-text">
                                    <?= $arResult["DETAIL_TEXT"] ?>
                                </div>
                            </div>
                        <?php endif; ?>
                        <?php if (!empty($arResult["DETAIL_PICTURE_SRC"])): ?>
                            <div class="news-detail-block-image">
                                <img 
                                    src="<?= htmlspecialchars($arResult["DETAIL_PICTURE_SRC"]) ?>" 
                                    alt="<?= htmlspecialchars($arResult["DETAIL_PICTURE_ALT"]) ?>"
                                    title="<?= htmlspecialchars($arResult["DETAIL_PICTURE_TITLE"]) ?>"
                                    class="news-detail-image"
                                />
                            </div>
                        <?php endif; ?>
                    </div>
                <?php endif; ?>
                
                <!-- Блоки из CONTENT -->
                <?php if (!empty($arResult["CONTENT_BLOCKS"])): ?>
                    <?php foreach ($arResult["CONTENT_BLOCKS"] as $block): ?>
                        <div class="news-detail-block" id="<?= htmlspecialchars($block["ANCHOR"]) ?>">
                            <?php if (!empty($block["TITLE"])): ?>
                                <h2 class="news-detail-block-title"><?= htmlspecialchars($block["TITLE"]) ?></h2>
                            <?php endif; ?>
                            <?php if (!empty($block["CONTENT"])): ?>
                                <div class="news-detail-block-content">
                                    <?= $block["CONTENT"] ?>
                                </div>
                            <?php endif; ?>
                            <?php if (!empty($block["PICTURE_SRC"])): ?>
                                <div class="news-detail-block-image">
                                    <img 
                                        src="<?= htmlspecialchars($block["PICTURE_SRC"]) ?>" 
                                        alt="<?= htmlspecialchars($block["PICTURE_ALT"]) ?>"
                                        title="<?= htmlspecialchars($block["PICTURE_TITLE"]) ?>"
                                        class="news-detail-image"
                                    />
                                </div>
                            <?php endif; ?>
                        </div>
                    <?php endforeach; ?>
                <?php endif; ?>
            </div>
            
            <!-- Правая колонка - навигация -->
            <?php if (!empty($arResult["CONTENT_NAVIGATION"])): ?>
                <div class="news-detail-navigation">
                    <div class="news-detail-nav-sticky">
                        <h3 class="news-detail-nav-title">Содержание</h3>
                        <nav class="news-detail-nav-list">
                            <?php foreach ($arResult["CONTENT_NAVIGATION"] as $navItem): ?>
                                <a href="#<?= htmlspecialchars($navItem["ANCHOR"]) ?>" class="news-detail-nav-item">
                                    <?= htmlspecialchars($navItem["TITLE"]) ?>
                                </a>
                            <?php endforeach; ?>
                        </nav>
                    </div>
                </div>
            <?php endif; ?>
        </div>
    </div>
</div>

<script>
(function() {
    // Плавная прокрутка к якорям
    const navItems = document.querySelectorAll('.news-detail-nav-item');
    navItems.forEach(function(item) {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            if (targetElement) {
                const offsetTop = targetElement.offsetTop - 100; // Отступ сверху
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Подсветка активного пункта навигации при прокрутке
    const blocks = document.querySelectorAll('.news-detail-block[id]');
    const navItemsArray = Array.from(navItems);
    
    function updateActiveNav() {
        let current = '';
        blocks.forEach(function(block) {
            const rect = block.getBoundingClientRect();
            if (rect.top <= 150) {
                current = block.id;
            }
        });
        
        navItemsArray.forEach(function(item) {
            const href = item.getAttribute('href').substring(1);
            if (href === current) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });
    }
    
    window.addEventListener('scroll', updateActiveNav);
    updateActiveNav();
})();
</script>

<!-- Related Articles -->
<?php
// Устанавливаем фильтр для исключения текущего элемента
global $relatedFilter;
if (!empty($arResult["ID"])) {
    $relatedFilter = array(
        "!ID" => $arResult["ID"]
    );
}

$APPLICATION->IncludeComponent(
    "bitrix:news.list",
    "related_articles",
    array(
        "ACTIVE_DATE_FORMAT" => "d.m.Y",
        "ADD_SECTIONS_CHAIN" => "N",
        "AJAX_MODE" => "N",
        "AJAX_OPTION_ADDITIONAL" => "",
        "AJAX_OPTION_HISTORY" => "N",
        "AJAX_OPTION_JUMP" => "N",
        "AJAX_OPTION_STYLE" => "Y",
        "CACHE_FILTER" => "N",
        "CACHE_GROUPS" => "Y",
        "CACHE_TIME" => "36000000",
        "CACHE_TYPE" => "A",
        "CHECK_DATES" => "Y",
        "DETAIL_URL" => "",
        "DISPLAY_BOTTOM_PAGER" => "N",
        "DISPLAY_DATE" => "Y",
        "DISPLAY_NAME" => "Y",
        "DISPLAY_PICTURE" => "Y",
        "DISPLAY_PREVIEW_TEXT" => "Y",
        "DISPLAY_TOP_PAGER" => "N",
        "FIELD_CODE" => array("", ""),
        "FILTER_NAME" => "relatedFilter",
        "HIDE_LINK_WHEN_NO_DETAIL" => "N",
        "IBLOCK_ID" => $arParams["IBLOCK_ID"] ?? "1",
        "IBLOCK_TYPE" => $arParams["IBLOCK_TYPE"] ?? "news",
        "INCLUDE_IBLOCK_INTO_CHAIN" => "N",
        "INCLUDE_SUBSECTIONS" => "Y",
        "MESSAGE_404" => "",
        "NEWS_COUNT" => "4",
        "PAGER_BASE_LINK_ENABLE" => "N",
        "PAGER_DESC_NUMBERING" => "N",
        "PAGER_DESC_NUMBERING_CACHE_TIME" => "36000",
        "PAGER_SHOW_ALL" => "N",
        "PAGER_SHOW_ALWAYS" => "N",
        "PAGER_TEMPLATE" => ".default",
        "PAGER_TITLE" => "Новости",
        "PARENT_SECTION" => "",
        "PARENT_SECTION_CODE" => "",
        "PREVIEW_TRUNCATE_LEN" => "",
        "PROPERTY_CODE" => array("NEWS_CATEGORY", ""),
        "SET_BROWSER_TITLE" => "N",
        "SET_LAST_MODIFIED" => "N",
        "SET_META_DESCRIPTION" => "N",
        "SET_META_KEYWORDS" => "N",
        "SET_STATUS_404" => "N",
        "SET_TITLE" => "N",
        "SHOW_404" => "N",
        "SORT_BY1" => "ACTIVE_FROM",
        "SORT_BY2" => "SORT",
        "SORT_ORDER1" => "DESC",
        "SORT_ORDER2" => "ASC",
    ),
    $component,
    array("HIDE_ICONS" => "Y")
);
?>

