<?php if (!defined("B_PROLOG_INCLUDED") || B_PROLOG_INCLUDED !== true) die(); ?>
<?php
use Bitrix\Main\Loader;

if (!Loader::includeModule("iblock")) {
    return;
}

$sprite = "/assets/fastonline_static-main/docs/assets/sprite.svg";
$iblockId = (int)$arParams["IBLOCK_ID"];

// Получаем разделы первого уровня с подсчетом элементов
$sections = [];
$res = CIBlockSection::GetList(
    ["SORT" => "ASC", "NAME" => "ASC"],
    ["IBLOCK_ID" => $iblockId, "DEPTH_LEVEL" => 1, "ACTIVE" => "Y"],
    true,
    ["ID", "NAME", "SECTION_PAGE_URL", "ELEMENT_CNT"]
);
while ($sec = $res->GetNext()) {
    $sections[$sec["ID"]] = [
        "ID" => $sec["ID"],
        "NAME" => $sec["NAME"],
        "URL" => $sec["SECTION_PAGE_URL"],
        "COUNT" => $sec["ELEMENT_CNT"],
        "CHILDREN" => []
    ];
}

if (!empty($sections)) {
    // Дочерние разделы
    $childRes = CIBlockSection::GetList(
        ["SORT" => "ASC", "NAME" => "ASC"],
        ["IBLOCK_ID" => $iblockId, "SECTION_ID" => array_keys($sections), "ACTIVE" => "Y"],
        true,
        ["ID", "IBLOCK_SECTION_ID", "NAME", "SECTION_PAGE_URL", "ELEMENT_CNT"]
    );
    while ($child = $childRes->GetNext()) {
        $parentId = (int)$child["IBLOCK_SECTION_ID"];
        if (isset($sections[$parentId])) {
            $sections[$parentId]["CHILDREN"][] = [
                "NAME" => $child["NAME"],
                "URL" => $child["SECTION_PAGE_URL"],
                "COUNT" => $child["ELEMENT_CNT"]
            ];
        }
    }
}

if (empty($sections)) {
    return;
}
?>

<section class="section section--color pt-80 pb-120">
    <div class="container">
        <div class="columns">
            <?php foreach ($sections as $section): ?>
                <div class="columns__col--4 columns__col-tab--6 columns__col-mob--12">
                    <div class="card card-cat">
                        <div class="card-cat__inner" data-show-wrap>
                            <div class="card-cat__header">
                                <p class="card__text-bold"><?= $section["NAME"] ?></p>
                                <span class="card-cat__header-count"><?= (int)$section["COUNT"] ?></span>
                            </div>
                            <div class="card-cat__body" data-show-block>
                                <ul class="card-cat__list" data-show-block-ref-height>
                                    <?php foreach ($section["CHILDREN"] as $child): ?>
                                        <li>
                                            <a class="card-cat__list-link" href="<?= $child["URL"] ?>">
                                                <span><?= $child["NAME"] ?></span>
                                                <span class="card-cat__list-count"><?= (int)$child["COUNT"] ?></span>
                                            </a>
                                        </li>
                                    <?php endforeach; ?>
                                </ul>
                            </div>
                            <?php if (!empty($section["CHILDREN"])): ?>
                                <button class="link link--underline mt-20" type="button" data-show-trigger="Посмотреть все категории">
                                    <?= GetMessage("FAST_CATALOG_SHOW_ALL") ?: "Посмотреть все категории"; ?>
                                </button>
                            <?php endif; ?>
                        </div>
                    </div>
                </div>
            <?php endforeach; ?>
        </div>

        <div class="columns__col--12 mt-30">
            <button class="button button--fill centered" type="button"><?= GetMessage("FAST_CATALOG_SHOW_MORE") ?: "Показать еще +10"; ?></button>
        </div>

        <div class="columns__col--12 mt-60 mob-hidden">
            <nav class="pagination centered">
                <?php if (!empty($arResult["NAV_RESULT"])): ?>
                    <?php
                    $nav = $arResult["NAV_RESULT"];
                    $currentPage = (int)$nav->NavPageNomer;
                    $pageCount = (int)$nav->NavPageCount;
                    $baseLink = strtok($APPLICATION->GetCurPageParam("", ["PAGEN_".$nav->NavNum], false), "?");
                    $pageParam = "PAGEN_".$nav->NavNum;
                    $buildLink = function($page) use ($baseLink, $pageParam) {
                        return $baseLink . "?" . $pageParam . "=" . $page;
                    };
                    ?>
                    <?php if ($currentPage > 1): ?>
                        <a class="pagination__item pagination__btn pagination__btn-prev" href="<?= $buildLink($currentPage - 1) ?>">
                            <svg><use xlink:href="<?= $sprite ?>#icon-pagination"></use></svg>
                        </a>
                    <?php endif; ?>
                    <?php for ($p = max(1, $currentPage - 2); $p <= min($pageCount, $currentPage + 2); $p++): ?>
                        <a class="pagination__item <?= $p === $currentPage ? "active" : "" ?>" href="<?= $buildLink($p) ?>"><?= $p ?></a>
                    <?php endfor; ?>
                    <?php if ($currentPage < $pageCount): ?>
                        <span class="pagination__item">...</span>
                        <a class="pagination__item" href="<?= $buildLink($pageCount) ?>"><?= $pageCount ?></a>
                        <a class="pagination__item pagination__btn pagination__btn-next" href="<?= $buildLink($currentPage + 1) ?>">
                            <svg><use xlink:href="<?= $sprite ?>#icon-pagination"></use></svg>
                        </a>
                    <?php endif; ?>
                <?php endif; ?>
            </nav>
        </div>
    </div>
</section>

