<?php 
if (!defined("B_PROLOG_INCLUDED") || B_PROLOG_INCLUDED !== true) die();

use Bitrix\Main\Loader;
use Bitrix\Iblock\SectionTable;

if (!empty($arResult["ITEMS"])): 
$sprite = "/assets/fastonline_static-main/docs/assets/sprite.svg";

// Получаем информацию о разделах для определения категорий
$sectionMap = []; // ID раздела => CODE раздела
$sectionNameMap = []; // ID раздела => NAME раздела
$sectionIds = [];
foreach ($arResult["ITEMS"] as $item) {
    if (!empty($item["IBLOCK_SECTION_ID"])) {
        $sectionId = is_array($item["IBLOCK_SECTION_ID"]) 
            ? (int)($item["IBLOCK_SECTION_ID"][0] ?? 0)
            : (int)$item["IBLOCK_SECTION_ID"];
        if ($sectionId > 0) {
            $sectionIds[] = $sectionId;
        }
    }
}
$sectionIds = array_unique(array_filter($sectionIds));

if (!empty($sectionIds) && Loader::includeModule("iblock")) {
    $sections = SectionTable::getList([
        "filter" => [
            "=ID" => $sectionIds,
            "=IBLOCK_ID" => (int)$arParams["IBLOCK_ID"]
        ],
        "select" => ["ID", "CODE", "NAME"],
    ])->fetchAll();
    
    foreach ($sections as $section) {
        $sectionMap[(int)$section["ID"]] = mb_strtolower(trim($section["CODE"] ?? ""));
        $sectionNameMap[(int)$section["ID"]] = $section["NAME"] ?? "";
    }
}

// Подсчитываем общее количество элементов для dropdown
$totalCount = count($arResult["ITEMS"]);
if (!empty($arResult["NAV_RESULT"])) {
    $totalCount = (int)$arResult["NAV_RESULT"]->NavRecordCount;
}

// Подсчитываем количество элементов для каждой категории
$categoryCounts = [
    "all" => $totalCount,
    "design" => 0,
    "integration" => 0,
    "typesetting" => 0,
    "support" => 0,
    "content" => 0,
    "seo" => 0,
];

// Предварительно определяем категорию для каждого элемента и считаем
foreach ($arResult["ITEMS"] as $item) {
    $sortItem = "all";
    if (!empty($item["IBLOCK_SECTION_ID"])) {
        $sectionId = is_array($item["IBLOCK_SECTION_ID"]) 
            ? (int)($item["IBLOCK_SECTION_ID"][0] ?? 0)
            : (int)$item["IBLOCK_SECTION_ID"];
        
        if ($sectionId > 0 && isset($sectionMap[$sectionId])) {
            $sectionCode = $sectionMap[$sectionId];
            if (in_array($sectionCode, ["design", "integration", "typesetting", "support", "content", "seo"])) {
                $sortItem = $sectionCode;
            } elseif (isset($sectionNameMap[$sectionId])) {
                $sectionName = mb_strtolower($sectionNameMap[$sectionId]);
                if (strpos($sectionName, "дизайн") !== false) {
                    $sortItem = "design";
                } elseif (strpos($sectionName, "интеграция") !== false) {
                    $sortItem = "integration";
                } elseif (strpos($sectionName, "верстка") !== false || strpos($sectionName, "верст") !== false) {
                    $sortItem = "typesetting";
                } elseif (strpos($sectionName, "поддержка") !== false || strpos($sectionName, "тех") !== false) {
                    $sortItem = "support";
                } elseif (strpos($sectionName, "контент") !== false) {
                    $sortItem = "content";
                } elseif (strpos($sectionName, "seo") !== false) {
                    $sortItem = "seo";
                }
            }
        }
    }
    
    // Fallback: проверяем свойство CATEGORY
    if ($sortItem === "all" && !empty($item["PROPERTIES"]["CATEGORY"]["VALUE"])) {
        $categoryValue = mb_strtolower($item["PROPERTIES"]["CATEGORY"]["VALUE"]);
        if (strpos($categoryValue, "дизайн") !== false) {
            $sortItem = "design";
        } elseif (strpos($categoryValue, "интеграция") !== false) {
            $sortItem = "integration";
        } elseif (strpos($categoryValue, "верстка") !== false || strpos($categoryValue, "верст") !== false) {
            $sortItem = "typesetting";
        } elseif (strpos($categoryValue, "поддержка") !== false || strpos($categoryValue, "тех") !== false) {
            $sortItem = "support";
        } elseif (strpos($categoryValue, "контент") !== false) {
            $sortItem = "content";
        } elseif (strpos($categoryValue, "seo") !== false) {
            $sortItem = "seo";
        }
    }
    
    if (isset($categoryCounts[$sortItem])) {
        $categoryCounts[$sortItem]++;
    }
}
?>
<div class="block-sort__dropdown" data-select>
    <button class="block-sort__dropdown-button" type="button" data-select-btn>
        <span>Все</span>
    </button>
    <svg class="block-sort__dropdown-icon">
        <use xlink:href="<?= $sprite ?>#icon-pagination"></use>
    </svg>
    <ul class="block-sort__list services-sort" data-select-list>
        <li class="block-sort__list-item services-sort__btn active" role="option" data-value="Все" data-sort-btn="all">
            Все <?= $categoryCounts["all"] ?>
        </li>
        <li class="block-sort__list-item services-sort__btn" role="option" data-value="Дизайн" data-sort-btn="design">
            Дизайн <?= $categoryCounts["design"] ?>
        </li>
        <li class="block-sort__list-item services-sort__btn" role="option" data-value="Интеграция" data-sort-btn="integration">
            Интеграция <?= $categoryCounts["integration"] ?>
        </li>
        <li class="block-sort__list-item services-sort__btn" role="option" data-value="Верстка" data-sort-btn="typesetting">
            Верстка <?= $categoryCounts["typesetting"] ?>
        </li>
        <li class="block-sort__list-item services-sort__btn" role="option" data-value="Тех поддержка" data-sort-btn="support">
            Тех поддержка <?= $categoryCounts["support"] ?>
        </li>
        <li class="block-sort__list-item services-sort__btn" role="option" data-value="Контент" data-sort-btn="content">
            Контент <?= $categoryCounts["content"] ?>
        </li>
        <li class="block-sort__list-item services-sort__btn" role="option" data-value="SEO" data-sort-btn="seo">
            SEO <?= $categoryCounts["seo"] ?>
        </li>
    </ul>
    <input class="block-sort__dropdown-input" type="text" name="select-category" value="" data-select-input />
</div>
<div class="block-sort-grid mb-60 mbm-20">
    <?php foreach ($arResult["ITEMS"] as $item): 
        $props = $item["PROPERTIES"] ?? [];
        $previewText = $item["PREVIEW_TEXT"] ?? $item["~PREVIEW_TEXT"] ?? "";
        
        // Получаем базовую цену (тип "Розничная цена")
        $price = "";
        if (!empty($item["PRICES"]["BASE"])) {
            $priceRow = $item["PRICES"]["BASE"];
            // Используем цену со скидкой, если есть, иначе обычную цену
            $price = !empty($priceRow["PRINT_DISCOUNT_VALUE"]) 
                ? $priceRow["PRINT_DISCOUNT_VALUE"] 
                : ($priceRow["PRINT_VALUE"] ?? "");
        } elseif (!empty($item["ITEM_PRICES"])) {
            // Fallback: если нет BASE, берем первую цену
            $priceRow = $item["ITEM_PRICES"][0];
            $price = $priceRow["PRINT_PRICE"] ?? $priceRow["PRINT_DISCOUNT_VALUE"] ?? "";
        } elseif (!empty($item["MIN_PRICE"])) {
            $priceRow = $item["MIN_PRICE"];
            $price = $priceRow["PRINT_PRICE"] ?? $priceRow["PRINT_DISCOUNT_VALUE"] ?? "";
        }
        
        // Определяем категорию для data-sort-item на основе кода раздела
        $sortItem = "all";
        if (!empty($item["IBLOCK_SECTION_ID"])) {
            $sectionId = is_array($item["IBLOCK_SECTION_ID"]) 
                ? (int)($item["IBLOCK_SECTION_ID"][0] ?? 0)
                : (int)$item["IBLOCK_SECTION_ID"];
            
            if ($sectionId > 0 && isset($sectionMap[$sectionId])) {
                $sectionCode = $sectionMap[$sectionId];
                // Используем код раздела напрямую, если он соответствует категориям
                if (in_array($sectionCode, ["design", "integration", "typesetting", "support", "content", "seo"])) {
                    $sortItem = $sectionCode;
                } elseif (isset($sectionNameMap[$sectionId])) {
                    // Fallback: проверяем по названию раздела
                    $sectionName = mb_strtolower($sectionNameMap[$sectionId]);
                    if (strpos($sectionName, "дизайн") !== false) {
                        $sortItem = "design";
                    } elseif (strpos($sectionName, "интеграция") !== false) {
                        $sortItem = "integration";
                    } elseif (strpos($sectionName, "верстка") !== false || strpos($sectionName, "верст") !== false) {
                        $sortItem = "typesetting";
                    } elseif (strpos($sectionName, "поддержка") !== false || strpos($sectionName, "тех") !== false) {
                        $sortItem = "support";
                    } elseif (strpos($sectionName, "контент") !== false) {
                        $sortItem = "content";
                    } elseif (strpos($sectionName, "seo") !== false) {
                        $sortItem = "seo";
                    }
                }
            }
        }
        
        // Fallback: проверяем свойство CATEGORY, если раздел не определен
        if ($sortItem === "all" && !empty($props["CATEGORY"]["VALUE"])) {
            $categoryValue = mb_strtolower($props["CATEGORY"]["VALUE"]);
            if (strpos($categoryValue, "дизайн") !== false) {
                $sortItem = "design";
            } elseif (strpos($categoryValue, "интеграция") !== false) {
                $sortItem = "integration";
            } elseif (strpos($categoryValue, "верстка") !== false || strpos($categoryValue, "верст") !== false) {
                $sortItem = "typesetting";
            } elseif (strpos($categoryValue, "поддержка") !== false || strpos($categoryValue, "тех") !== false) {
                $sortItem = "support";
            } elseif (strpos($categoryValue, "контент") !== false) {
                $sortItem = "content";
            } elseif (strpos($categoryValue, "seo") !== false) {
                $sortItem = "seo";
            }
        }
    ?>
    <div class="block-sort-grid__item" data-sort-item="<?= htmlspecialchars($sortItem) ?>">
        <div class="card card-srv">
            <div class="card-srv__top">
                <div class="card__text-bold"><?= htmlspecialchars($item["NAME"]) ?></div>
                <div class="editor card-srv__text">
                    <p><?= $previewText ?></p>
                </div>
            </div>
            <div class="card-srv__bottom">
                <?php if (!empty($price)): ?>
                    <div class="card__text-bold"><?= $price ?></div>
                <?php endif; ?>
                <?php
                // Формируем URL для детальной страницы
                // При SEF_MODE = "N" компонент может не генерировать правильный URL,
                // поэтому формируем вручную на основе DETAIL_URL из параметров компонента
                $elementCode = $item["CODE"] ?? "";
                if (empty($elementCode) && !empty($item["ID"])) {
                    $elementCode = $item["ID"];
                }
                
                // Формируем URL согласно шаблону DETAIL_URL: /services/#ELEMENT_CODE#/
                $detailUrl = "#";
                if (!empty($elementCode)) {
                    // Используем шаблон из параметров компонента
                    $detailUrlTemplate = $arParams["DETAIL_URL"] ?? "/services/#ELEMENT_CODE#/";
                    $detailUrl = str_replace("#ELEMENT_CODE#", htmlspecialchars($elementCode), $detailUrlTemplate);
                    // Убираем лишние слеши
                    $detailUrl = preg_replace('#/+#', '/', $detailUrl);
                }
                ?>
                <a class="button button--light card-srv__button" href="<?= htmlspecialchars($detailUrl) ?>">
                    Подробнее
                </a>
            </div>
        </div>
    </div>
    <?php endforeach; ?>
</div>
<?php if (!empty($arResult["NAV_RESULT"]) && $arResult["NAV_RESULT"]->NavPageCount > 1): ?>
    <button class="button button--fill centered mb-60 mbm-0" type="button" data-load-more-services>Показать еще +10</button>
    <div class="mob-hidden">
        <?php
        // Выводим пагинацию в стиле оригинальной верстки
        $currentPage = (int)$arResult["NAV_RESULT"]->NavPageNomer;
        $totalPages = (int)$arResult["NAV_RESULT"]->NavPageCount;
        $navNum = $arResult["NAV_RESULT"]->NavNum;
        $baseLink = $APPLICATION->GetCurPageParam("", ["PAGEN_" . $navNum], false);
        
        $buildLink = function($page) use ($baseLink, $navNum) {
            if ($page == 1) {
                return $baseLink;
            }
            return $baseLink . (strpos($baseLink, "?") !== false ? "&" : "?") . "PAGEN_" . $navNum . "=" . $page;
        };
        ?>
        <nav class="pagination centered">
            <?php if ($currentPage > 1): ?>
                <a class="pagination__item pagination__btn pagination__btn-prev" href="<?= htmlspecialchars($buildLink($currentPage - 1)) ?>">
                    <svg>
                        <use xlink:href="<?= $sprite ?>#icon-pagination"></use>
                    </svg>
                </a>
            <?php endif; ?>
            
            <?php
            $startPage = max(1, $currentPage - 2);
            $endPage = min($totalPages, $currentPage + 2);
            
            if ($currentPage > 3) {
                ?><a class="pagination__item" href="<?= htmlspecialchars($buildLink(1)) ?>">1</a><?php
                if ($currentPage > 4) {
                    ?><span class="pagination__item">...</span><?php
                }
            }
            
            for ($p = $startPage; $p <= $endPage; $p++): ?>
                <a class="pagination__item <?= $p === $currentPage ? "active" : "" ?>" href="<?= htmlspecialchars($buildLink($p)) ?>"><?= $p ?></a>
            <?php endfor; ?>
            
            <?php if ($currentPage < $totalPages - 2): ?>
                <span class="pagination__item">...</span>
                <a class="pagination__item" href="<?= htmlspecialchars($buildLink($totalPages)) ?>"><?= $totalPages ?></a>
            <?php endif; ?>
            
            <?php if ($currentPage < $totalPages): ?>
                <a class="pagination__item pagination__btn pagination__btn-next" href="<?= htmlspecialchars($buildLink($currentPage + 1)) ?>">
                    <svg>
                        <use xlink:href="<?= $sprite ?>#icon-pagination"></use>
                    </svg>
                </a>
            <?php endif; ?>
        </nav>
    </div>
<?php endif; ?>
<?php endif; ?>
