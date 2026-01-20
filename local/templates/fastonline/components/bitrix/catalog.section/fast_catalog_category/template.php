<?php
if (!defined("B_PROLOG_INCLUDED") || B_PROLOG_INCLUDED !== true) {
    die();
}

use Bitrix\Iblock\SectionTable;
use Bitrix\Main\Loader;

global $APPLICATION;

$sprite = "/assets/fastonline_static-main/docs/assets/sprite.svg";
$sectionId = (int)($arResult["SECTION"]["ID"] ?? 0);
$iblockId = (int)$arParams["IBLOCK_ID"];

// Собираем дочерние разделы для фильтра "Категории"
$childSections = [];
if ($sectionId > 0 && $iblockId > 0 && Loader::includeModule("iblock")) {
    $childSections = SectionTable::getList([
        "filter" => [
            "=IBLOCK_ID" => $iblockId,
            "=IBLOCK_SECTION_ID" => $sectionId,
            "=ACTIVE" => "Y",
        ],
        "select" => ["ID", "NAME", "SECTION_PAGE_URL", "ELEMENT_CNT"],
        "order" => ["SORT" => "ASC", "NAME" => "ASC"],
    ])->fetchAll();
}

// Построение карточек
$buildCard = static function ($item) use ($sprite) {
    $props = $item["PROPERTIES"] ?? [];

    $priceRow = null;
    if (!empty($item["ITEM_PRICES"])) {
        $priceRow = $item["ITEM_PRICES"][0];
    } elseif (!empty($item["MIN_PRICE"])) {
        $priceRow = $item["MIN_PRICE"];
    } elseif (!empty($item["PRICES"])) {
        $priceRow = reset($item["PRICES"]);
    }
    $price = $priceRow["PRINT_PRICE"] ?? $priceRow["PRINT_DISCOUNT_VALUE"] ?? "";

    $rating = (int)($props["RATING"]["VALUE"] ?? 4);
    $ratingCount = $props["RATING_COUNT"]["VALUE"] ?? "";

    $category = $props["CATEGORY"]["VALUE"] ?? "";

    $logo = null;
    if (!empty($props["LOGO"]["VALUE"])) {
        $logo = CFile::GetFileArray($props["LOGO"]["VALUE"]);
    }

    ob_start();
    ?>
    <div class="columns__col--4 columns__col-laptop--6 columns__col-mob--12">
        <div class="card-prod card-prod--min">
            <div class="card-prod__top card-prod__top--min">
                <button class="card-prod__button-fav card-prod__button-fav--min" type="button" data-fav>
                    <svg><use xlink:href="<?= $sprite ?>#icon-fav"></use></svg>
                </button>
                <?php if (!empty($item["PREVIEW_PICTURE"]["SRC"])): ?>
                    <picture class="card-prod__picture">
                        <img src="<?= $item["PREVIEW_PICTURE"]["SRC"] ?>" alt="<?= $item["NAME"] ?>">
                    </picture>
                <?php endif; ?>
            </div>
            <div class="card-prod__bottom card-prod__bottom--min">
                <div class="card-prod__bottom-inner">
                    <div class="card-prod__bottom-block mb-10">
                        <div class="card-prod__specific--min">
                            <div class="rating">
                                <div class="rating__stars" data-rating="<?= $rating ?>">
                                    <?php for ($i = 0; $i < 5; $i++): ?>
                                        <svg class="rating__stars-icon rating__stars-icon--min">
                                            <use xlink:href="<?= $sprite ?>#icon-star"></use>
                                        </svg>
                                    <?php endfor; ?>
                                </div>
                                <?php if ($ratingCount !== ""): ?>
                                    <div class="rating__count">(<?= $ratingCount ?>)</div>
                                <?php endif; ?>
                            </div>
                            <?php if ($category): ?>
                                <p class="card-prod__specific-text--min"><?= $category ?></p>
                            <?php endif; ?>
                        </div>
                        <?php if ($logo && !empty($logo["SRC"])): ?>
                            <picture class="card-prod__info-logo card-prod__info-logo--min">
                                <img src="<?= $logo["SRC"] ?>" alt="logo">
                            </picture>
                        <?php endif; ?>
                    </div>
                    <div class="card__text-bold card-prod__title card-prod__title--min">
                        <?= $item["NAME"] ?>
                    </div>
                    <div class="card-prod__info card-prod__bottom-block mb-30">
                        <?php if ($price): ?>
                            <div class="card-prod__price--min"><?= $price ?></div>
                        <?php endif; ?>
                    </div>
                    <div class="card-prod__bottom-block card-prod__buttons-wrap">
                        <a class="button button--light card-prod__button--min" href="<?= $item["DETAIL_PAGE_URL"] ?>">Подробнее</a>
                        <a class="button button--fill card-prod__button--min card-prod__button--demo" href="<?= $item["DETAIL_PAGE_URL"] ?>">
                            <span>Демо</span>
                            <svg><use xlink:href="<?= $sprite ?>#icon-four-arrows"></use></svg>
                        </a>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <?php
    return ob_get_clean();
};
?>

<?php if (!empty($arResult["ITEMS"])): ?>
<section class="section">
    <div class="section__header mb-50 mbm-20">
        <div class="container">
            <h1 class="title"><?= $arResult["SECTION"]["NAME"] ?: GetMessage("FAST_CATALOG_TITLE") ?></h1>
        </div>
    </div>
    <div class="section--color pt-55 pb-120 mb-120">
        <div class="container">
            <div class="columns">
                <div class="columns__col--3">
                    <aside class="filter filter-catalog filter--mobile-view" data-filter>
                        <div class="filter--mobile">
                            <div class="filter--mobile__title">Фильтр</div>
                            <button class="filter--mobile__btn-close" type="button" data-close="filter">
                                <svg><use xlink:href="<?= $sprite ?>#icon-close"></use></svg>
                            </button>
                        </div>

                        <?php if (!empty($childSections)): ?>
                            <div class="filter__block">
                                <div class="filter__block-title">Категории</div>
                                <?php foreach ($childSections as $child): ?>
                                    <div class="filter__block-item">
                                        <label>
                                            <input type="checkbox" name="section[]" value="<?= (int)$child["ID"] ?>">
                                            <span><?= $child["NAME"] ?></span>
                                        </label>
                                        <span class="filter__count">(<?= (int)($child["ELEMENT_CNT"] ?? 0) ?>)</span>
                                    </div>
                                <?php endforeach; ?>
                            </div>
                        <?php endif; ?>

                        <div class="filter__block">
                            <div class="filter__block-title">Темы</div>
                            <div class="collapse filter__collapse" data-collapse data-collapse-multiple data-duration="1000">
                                <div class="collapse__wrapper filter__block-item">
                                    <div class="collapse__item" data-collapse-item>
                                        <div class="collapse__trigger filter__collapse-trigger active" data-collapse-trigger>
                                            <span>Готовые интернет-магазины</span>
                                            <svg class="collapse__icon active" data-collapse-icon>
                                                <use xlink:href="<?= $sprite ?>#icon-pagination"></use>
                                            </svg>
                                        </div>
                                        <div class="collapse__content collapse-show" data-collapse-content>
                                            <div class="collapse__inner filter__collapse-inner">
                                                <div class="filter__block-item">
                                                    <label>
                                                        <input type="checkbox" name="">
                                                        <span>Готовые интернет-магазины</span>
                                                    </label>
                                                    <span class="filter__count">(10)</span>
                                                </div>
                                                <div class="filter__block-item">
                                                    <label>
                                                        <input type="checkbox" name="">
                                                        <span>Досуг, развлечения, хобби</span>
                                                    </label>
                                                    <span class="filter__count">(10)</span>
                                                </div>
                                                <div class="filter__block-item">
                                                    <label>
                                                        <input type="checkbox" name="">
                                                        <span>Оборудование для бизнеса</span>
                                                    </label>
                                                    <span class="filter__count">(10)</span>
                                                </div>
                                                <div class="filter__block-item">
                                                    <label>
                                                        <input type="checkbox" name="">
                                                        <span>Одежда, обувь и аксессуары</span>
                                                    </label>
                                                    <span class="filter__count">(10)</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div class="collapse__wrapper filter__block-item">
                                    <div class="collapse__item" data-collapse-item>
                                        <div class="collapse__trigger filter__collapse-trigger" data-collapse-trigger>
                                            <span>Готовые интернет-магазины</span>
                                            <svg class="collapse__icon" data-collapse-icon>
                                                <use xlink:href="<?= $sprite ?>#icon-pagination"></use>
                                            </svg>
                                        </div>
                                        <div class="collapse__content" data-collapse-content>
                                            <div class="collapse__inner filter__collapse-inner">
                                                <div class="filter__block-item">
                                                    <label>
                                                        <input type="checkbox" name="">
                                                        <span>Готовые интернет-магазины</span>
                                                    </label>
                                                    <span class="filter__count">(10)</span>
                                                </div>
                                                <div class="filter__block-item">
                                                    <label>
                                                        <input type="checkbox" name="">
                                                        <span>Досуг, развлечения, хобби</span>
                                                    </label>
                                                    <span class="filter__count">(10)</span>
                                                </div>
                                                <div class="filter__block-item">
                                                    <label>
                                                        <input type="checkbox" name="">
                                                        <span>Оборудование для бизнеса</span>
                                                    </label>
                                                    <span class="filter__count">(10)</span>
                                                </div>
                                                <div class="filter__block-item">
                                                    <label>
                                                        <input type="checkbox" name="">
                                                        <span>Одежда, обувь и аксессуары</span>
                                                    </label>
                                                    <span class="filter__count">(10)</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div class="filter__block" data-show-wrap>
                            <div class="filter__block-title">Цвета</div>
                            <div class="filter__block--colors" data-show-block>
                                <?php
                                $colors = [
                                    ["title" => "белый", "color" => ""],
                                    ["title" => "фиолетовый", "color" => "#8A53FF"],
                                    ["title" => "красный", "color" => "#FF0000"],
                                    ["title" => "розовый", "color" => "#FF60E5"],
                                    ["title" => "зеленый", "color" => "#BEF72E"],
                                    ["title" => "черный", "color" => "#222222"],
                                    ["title" => "серый", "color" => "#D5D5E2"],
                                    ["title" => "оранжевый", "color" => "#FFA800"],
                                    ["title" => "голубой", "color" => "#02E1FF"],
                                    ["title" => "синий", "color" => "#0276FF"],
                                ];
                                foreach ($colors as $color):
                                    ?>
                                    <div class="filter__block-item">
                                        <label>
                                            <input type="checkbox" name="">
                                            <span <?= $color["color"] ? 'style="--color: ' . $color["color"] . '"' : '' ?>>
                                                <?= $color["title"] ?>
                                            </span>
                                        </label>
                                        <span class="filter__count">(10)</span>
                                    </div>
                                <?php endforeach; ?>
                            </div>
                            <button class="link link--underline mt-20" type="button" data-show-trigger="Посмотреть все цвета">
                                Посмотреть все цвета
                            </button>
                        </div>

                        <button class="button button--outline centered" type="button" data-form-reset>Сбросить всё</button>
                    </aside>
                </div>
                <div class="columns__col--9 columns__col-laptop-min--12">
                    <div class="columns">
                        <div class="columns__col--12">
                            <div class="filter-toolbar">
                                <button class="filter-toolbar__btn" type="button" data-open="filter">
                                    <span class="filter-toolbar__btn-text">Фильтр</span>
                                    <svg class="filter-toolbar__btn-icon">
                                        <use xlink:href="<?= $sprite ?>#icon-filter"></use>
                                    </svg>
                                </button>
                                <button class="filter-toolbar__btn" type="button" data-open="sorting">
                                    <span class="filter-toolbar__btn-text">Сортировка</span>
                                    <svg class="filter-toolbar__btn-icon">
                                        <use xlink:href="<?= $sprite ?>#icon-sorting"></use>
                                    </svg>
                                </button>
                            </div>

                            <div class="sorting filter--mobile-view" data-sorting>
                                <div class="filter--mobile">
                                    <div class="filter--mobile__title">Сортировка</div>
                                    <button class="filter--mobile__btn-close" type="button" data-close="sorting">
                                        <svg><use xlink:href="<?= $sprite ?>#icon-close"></use></svg>
                                    </button>
                                </div>
                                <div class="sorting__item">
                                    <label>
                                        <input type="radio" name="range">
                                        <div>
                                            <span>По популярности</span>
                                            <svg><use xlink:href="<?= $sprite ?>#icon-pagination"></use></svg>
                                        </div>
                                    </label>
                                </div>
                                <div class="sorting__item">
                                    <label>
                                        <input type="radio" name="range">
                                        <div>
                                            <span>По цене</span>
                                            <svg><use xlink:href="<?= $sprite ?>#icon-pagination"></use></svg>
                                        </div>
                                    </label>
                                </div>
                                <div class="sorting__item">
                                    <label>
                                        <input type="radio" name="range">
                                        <div>
                                            <span>По дате публикации</span>
                                            <svg><use xlink:href="<?= $sprite ?>#icon-pagination"></use></svg>
                                        </div>
                                    </label>
                                </div>
                            </div>
                        </div>

                        <?php foreach ($arResult["ITEMS"] as $item): ?>
                            <?= $buildCard($item) ?>
                        <?php endforeach; ?>

                        <?php if (!empty($arResult["NAV_RESULT"])): ?>
                            <div class="columns__col--12 mt-30">
                                <?php
                                $APPLICATION->IncludeComponent(
                                    "bitrix:main.pagenavigation",
                                    "fast_pagination",
                                    [
                                        "NAV_OBJECT" => $arResult["NAV_RESULT"],
                                        "SEF_MODE" => "N",
                                    ],
                                    false
                                );
                                ?>
                            </div>
                        <?php endif; ?>
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>
<?php else: ?>
    <section class="section">
        <div class="container">
            <div class="section__header section__header--centered mb-50 mbm-15">
                <h2 class="title"><?= GetMessage("FAST_CATALOG_TITLE") ?: "Каталог"; ?></h2>
            </div>
            <div class="editor">
                <p><?= GetMessage("FAST_CATALOG_EMPTY") ?: "В этом разделе пока нет товаров."; ?></p>
            </div>
        </div>
    </section>
<?php endif; ?>

