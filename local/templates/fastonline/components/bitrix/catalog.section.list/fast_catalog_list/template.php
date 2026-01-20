<?php if (!defined("B_PROLOG_INCLUDED") || B_PROLOG_INCLUDED !== true) die(); ?>
<?php
use Bitrix\Main\Loader;

if (!Loader::includeModule("iblock")) {
    return;
}

$this->setFrameMode(true);

$sprite = "/assets/fastonline_static-main/docs/assets/sprite.svg";
$iblockId = (int)$arParams["IBLOCK_ID"];
$sectionUrl = $arParams["SECTION_URL"] ?? "/catalog/#SECTION_CODE#/";

// Группируем разделы из $arResult["SECTIONS"] по родительским разделам
$sections = [];
$children = [];

if (!empty($arResult["SECTIONS"])) {
    foreach ($arResult["SECTIONS"] as $section) {
        $sectionId = (int)$section["ID"];
        $parentId = (int)($section["IBLOCK_SECTION_ID"] ?? 0);
        $depthLevel = (int)($section["DEPTH_LEVEL"] ?? 1);
        
        // Генерируем URL
        $code = trim($section["CODE"] ?? "");
        if (empty($code)) {
            $code = $sectionId;
        }
        $url = str_replace("#SECTION_CODE#", $code, $sectionUrl);
        
        $sectionData = [
            "ID" => $sectionId,
            "CODE" => $code,
            "NAME" => $section["NAME"],
            "URL" => $url,
            "COUNT" => (int)($section["ELEMENT_CNT"] ?? 0),
            "DEPTH_LEVEL" => $depthLevel,
            "PARENT_ID" => $parentId
        ];
        
        if ($depthLevel == 1) {
            // Это родительский раздел
            $sections[$sectionId] = $sectionData;
            $sections[$sectionId]["CHILDREN"] = [];
        } else {
            // Это подраздел
            $children[] = $sectionData;
        }
    }
    
    // Распределяем подразделы по родительским разделам
    foreach ($children as $child) {
        $parentId = $child["PARENT_ID"];
        if (isset($sections[$parentId])) {
            $sections[$parentId]["CHILDREN"][] = $child;
        }
    }
}

if (empty($sections)) {
    return;
}

// Пагинация для секций
$pageSize = 18; // Количество секций на странице
$currentPage = isset($_GET["PAGEN_1"]) ? (int)$_GET["PAGEN_1"] : 1;
$totalSections = count($sections);
$totalPages = ceil($totalSections / $pageSize);
$offset = ($currentPage - 1) * $pageSize;
$paginatedSections = array_slice($sections, $offset, $pageSize, true);
?>

<section class="section--color pt-80 pb-120">
    <div class="container">
        <div class="columns">
            <?php foreach ($paginatedSections as $section): ?>
                <div class="columns__col--4 columns__col-tab--6 columns__col-mob--12">
                    <div class="card card-cat">
                        <div class="card-cat__inner" data-show-wrap>
                            <div class="card-cat__header">
                                <p class="card__text-bold"><?= htmlspecialchars($section["NAME"]) ?></p>
                                <span class="card-cat__header-count"><?= (int)$section["COUNT"] ?></span>
                            </div>
                            <div class="card-cat__body" data-show-block>
                                <ul class="card-cat__list" data-show-block-ref-height>
                                    <?php foreach ($section["CHILDREN"] as $child): ?>
                                        <li>
                                            <a class="card-cat__list-link" href="<?= htmlspecialchars($child["URL"]) ?>">
                                                <span><?= htmlspecialchars($child["NAME"]) ?></span>
                                                <span class="card-cat__list-count"><?= (int)$child["COUNT"] ?></span>
                                            </a>
                                        </li>
                                    <?php endforeach; ?>
                                </ul>
                            </div>
                            <?php if (!empty($section["CHILDREN"])): ?>
                                <button class="link link--underline mt-20" type="button" data-show-trigger="Посмотреть все категории">
                                    Посмотреть все категории
                                </button>
                            <?php endif; ?>
                        </div>
                    </div>
                </div>
            <?php endforeach; ?>
        </div>

        <div class="columns__col--12 mt-30">
            <button class="button button--fill centered" type="button">Показать еще +10</button>
        </div>

        <?php if ($totalPages > 1): ?>
            <div class="columns__col--12 mt-60 mob-hidden">
                <nav class="pagination centered">
                    <?php
                    $baseLink = $APPLICATION->GetCurPageParam("", ["PAGEN_1"], false);
                    $buildLink = function($page) use ($baseLink) {
                        return $baseLink . ($page > 1 ? "?PAGEN_1=" . $page : "");
                    };
                    ?>
                    <?php if ($currentPage > 1): ?>
                        <a class="pagination__item pagination__btn pagination__btn-prev" href="<?= htmlspecialchars($buildLink($currentPage - 1)) ?>">
                            <svg>
                                <use xlink:href="<?= $sprite ?>#icon-pagination"></use>
                            </svg>
                        </a>
                    <?php endif; ?>
                    <?php
                    // Показываем страницы вокруг текущей (как в оригинале: 1, 2, 3, 4, 5, ..., 156)
                    $startPage = max(1, $currentPage - 2);
                    $endPage = min($totalPages, $currentPage + 2);
                    
                    // Если текущая страница далеко от начала, показываем первую
                    if ($currentPage > 3) {
                        ?><a class="pagination__item" href="<?= htmlspecialchars($buildLink(1)) ?>">1</a><?php
                        if ($currentPage > 4) {
                            ?><span class="pagination__item">...</span><?php
                        }
                    }
                    
                    // Показываем страницы вокруг текущей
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
    </div>
</section>
