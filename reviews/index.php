<?php
require($_SERVER["DOCUMENT_ROOT"]."/bitrix/header.php");
$APPLICATION->SetTitle("Отзывы");
$APPLICATION->SetPageProperty("description", "Отзывы наших клиентов о работе с нами");
?>
<section class="section mt-30 mb-30 mtm-15 mbm-20">
    <div class="container">
        <?php $APPLICATION->IncludeComponent(
            "bitrix:breadcrumb",
            "",
            [
                "START_FROM" => "0",
                "PATH" => "",
                "SITE_ID" => "s1"
            ],
            false
        ); ?>
    </div>
</section>
<section class="section mb-160 mbm-30">
    <div class="container">
        <div class="section__header mb-55 mbm-20">
            <h1 class="title">Отзывы</h1>
        </div>
        <div class="columns">
            <div class="columns__col--9 columns__col-laptop-min--12 order-laptop-min--2">
                <?php $APPLICATION->IncludeComponent(
                    "bitrix:news.list",
                    "fast_reviews_page",
                    [
                        "IBLOCK_ID" => ID_REVIEWS,
                        "IBLOCK_TYPE" => "fast_content",
                        "NEWS_COUNT" => "10",
                        "SORT_BY1" => "SORT",
                        "SORT_ORDER1" => "ASC",
                        "SORT_BY2" => "ID",
                        "SORT_ORDER2" => "DESC",
                        "FIELD_CODE" => ["NAME", "PREVIEW_TEXT", "PREVIEW_PICTURE"],
                        "PROPERTY_CODE" => ["POSITION", "RATING"],
                        "CHECK_DATES" => "Y",
                        "DETAIL_URL" => "",
                        "AJAX_MODE" => "N",
                        "AJAX_OPTION_JUMP" => "N",
                        "AJAX_OPTION_STYLE" => "Y",
                        "AJAX_OPTION_HISTORY" => "N",
                        "CACHE_TYPE" => "A",
                        "CACHE_TIME" => "36000000",
                        "CACHE_FILTER" => "N",
                        "CACHE_GROUPS" => "Y",
                        "PREVIEW_TRUNCATE_LEN" => "",
                        "ACTIVE_DATE_FORMAT" => "d.m.Y",
                        "SET_TITLE" => "N",
                        "SET_BROWSER_TITLE" => "N",
                        "SET_META_KEYWORDS" => "N",
                        "SET_META_DESCRIPTION" => "N",
                        "SET_STATUS_404" => "N",
                        "INCLUDE_IBLOCK_INTO_CHAIN" => "N",
                        "ADD_SECTIONS_CHAIN" => "N",
                        "HIDE_LINK_WHEN_NO_DETAIL" => "N",
                        "PARENT_SECTION" => "",
                        "PARENT_SECTION_CODE" => "",
                        "INCLUDE_SUBSECTIONS" => "Y",
                        "DISPLAY_TOP_PAGER" => "N",
                        "DISPLAY_BOTTOM_PAGER" => "Y",
                        "PAGER_TITLE" => "Отзывы",
                        "PAGER_SHOW_ALWAYS" => "N",
                        "PAGER_TEMPLATE" => ".default",
                        "PAGER_DESC_NUMBERING" => "N",
                        "PAGER_DESC_NUMBERING_CACHE_TIME" => "36000",
                        "PAGER_SHOW_ALL" => "N",
                        "PAGER_BASE_LINK_ENABLE" => "Y",
                        "SET_STATUS_404" => "N",
                        "SHOW_404" => "N",
                        "MESSAGE_404" => ""
                    ],
                    false
                ); ?>
                <div class="tab-visible">
                    <button class="button button--fill centered" data-load-more-reviews>Показать еще +10</button>
                </div>
            </div>
            <div class="columns__col--3 columns__col-laptop-min--12 order-laptop-min--1">
                <div class="review-sticky-card">
                    <div class="review-sticky-card__text">Нам важно ваше мнение! Оставьте отзыв!</div>
                    <button class="button order-laptop button--fill review-sticky-card__button" type="button" data-fancybox data-src="#modalRewiew">
                        Оставить отзыв
                    </button>
                </div>
            </div>
        </div>
    </div>
</section>
<?php require($_SERVER["DOCUMENT_ROOT"]."/bitrix/footer.php"); ?>

