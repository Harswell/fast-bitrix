<?php
if (!defined("B_PROLOG_INCLUDED") || B_PROLOG_INCLUDED !== true) {
    die();
}

use Bitrix\Main\Loader;

if (empty($arResult["ITEMS"])) {
    return;
}

if (!Loader::includeModule("iblock")) {
    return;
}

// Получаем названия родительских разделов первого уровня по ID раздела элемента
$topSectionNames = [];
$sectionIds = [];
foreach ($arResult["ITEMS"] as $item) {
    // IBLOCK_SECTION_ID может быть числом или массивом
    $sectionId = null;
    if (!empty($item["IBLOCK_SECTION_ID"])) {
        if (is_array($item["IBLOCK_SECTION_ID"])) {
            $sectionId = !empty($item["IBLOCK_SECTION_ID"][0]) ? (int)$item["IBLOCK_SECTION_ID"][0] : null;
        } else {
            $sectionId = (int)$item["IBLOCK_SECTION_ID"];
        }
    }
    
    if ($sectionId) {
        $sectionIds[] = $sectionId;
    }
}
$sectionIds = array_unique(array_filter($sectionIds));

if ($sectionIds) {
    // Получаем все разделы с их родителями
    $res = CIBlockSection::GetList(
        [],
        ["ID" => $sectionIds, "IBLOCK_ID" => (int)$arParams["IBLOCK_ID"]],
        false,
        ["ID", "IBLOCK_SECTION_ID", "NAME"]
    );
    $byId = [];
    while ($sec = $res->GetNext()) {
        $byId[(int)$sec["ID"]] = $sec;
    }
    
    // Для каждого раздела находим раздел первого уровня (родителя)
    foreach ($byId as $id => $sec) {
        $parentId = $id;
        // Поднимаемся по цепочке родителей до раздела первого уровня
        while (!empty($byId[$parentId]["IBLOCK_SECTION_ID"])) {
            $parentId = (int)$byId[$parentId]["IBLOCK_SECTION_ID"];
            // Если родитель не в нашем списке, получаем его из базы
            if (!isset($byId[$parentId])) {
                $parentRes = CIBlockSection::GetList(
                    [],
                    ["ID" => $parentId, "IBLOCK_ID" => (int)$arParams["IBLOCK_ID"]],
                    false,
                    ["ID", "IBLOCK_SECTION_ID", "NAME"]
                );
                if ($parentSec = $parentRes->GetNext()) {
                    $byId[$parentId] = $parentSec;
                } else {
                    break;
                }
            }
        }
        // Сохраняем название раздела первого уровня
        $topSectionNames[$id] = $byId[$parentId]["NAME"] ?? $sec["NAME"];
    }
}
?>
<div class="columns">
    <?php foreach ($arResult["ITEMS"] as $item): 
        // Получаем изображение (компонент catalog.section уже обрабатывает файлы)
        $pictureSrc = $item["PREVIEW_PICTURE"]["SRC"] ?: ($item["DETAIL_PICTURE"]["SRC"] ?? "/assets/fastonline_static-main/docs/assets/images/news-item-1.png");
        $pictureAlt = $item["PREVIEW_PICTURE"]["ALT"] ?: ($item["DETAIL_PICTURE"]["ALT"] ?? $item["NAME"]);
        
        // Получаем название раздела первого уровня для элемента
        $sectionName = "";
        $sectionId = null;
        if (!empty($item["IBLOCK_SECTION_ID"])) {
            if (is_array($item["IBLOCK_SECTION_ID"])) {
                $sectionId = !empty($item["IBLOCK_SECTION_ID"][0]) ? (int)$item["IBLOCK_SECTION_ID"][0] : null;
            } else {
                $sectionId = (int)$item["IBLOCK_SECTION_ID"];
            }
        }
        if ($sectionId) {
            $sectionName = $topSectionNames[$sectionId] ?? "";
        }
        
        // URL для детальной страницы формируется компонентом на основе DETAIL_URL
        $detailUrl = $item["DETAIL_PAGE_URL"] ?: "#";
    ?>
        <div class="columns__col--4 columns__col-laptop-min--6 columns__col-mob--12">
            <a class="card card-news card-news--transparent block-news__item block-news__item--extra"
               href="<?= $detailUrl ?>">
                <div class="card-news__top block-news__item--extra-top">
                    <picture class="card-news__top-pic">
                        <img src="<?= $pictureSrc ?>" alt="<?= htmlspecialchars($pictureAlt) ?>">
                    </picture>
                </div>
                <div class="card-news__bottom">
                    <?php if ($sectionName): ?>
                        <div class="card-news__type"><?= htmlspecialchars($sectionName) ?></div>
                    <?php endif; ?>
                    <div class="card__text-bold card-news__title"><?= htmlspecialchars($item["NAME"]) ?></div>
                </div>
            </a>
        </div>
    <?php endforeach; ?>
</div>
<?php if (count($arResult["ITEMS"]) >= 6): ?>
<button class="button button--mob-wide button--fill only-mobile mt-15">Показать ещё +10</button>
<?php endif; ?>
