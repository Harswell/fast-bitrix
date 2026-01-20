<?php if (!defined("B_PROLOG_INCLUDED") || B_PROLOG_INCLUDED !== true) die(); ?>
<?php if (!empty($arResult["ITEMS"])): ?>
<div class="reviews mb-60 mbm-20">
    <?php foreach ($arResult["ITEMS"] as $item): 
        $picture = $item["PREVIEW_PICTURE"];
        $pictureSrc = $picture ? $picture["SRC"] : "/assets/fastonline_static-main/docs/assets/images/img-2.jpg";
        $pictureAlt = $picture ? $picture["ALT"] : $item["NAME"];
    ?>
    <article class="card-review">
        <picture class="card-review__picture">
            <img src="<?= $pictureSrc ?>" alt="<?= htmlspecialchars($pictureAlt) ?>">
        </picture>
        <div class="card-review__content">
            <div class="card-review__text-bold"><?= htmlspecialchars($item["NAME"]) ?></div>
            <div class="card-review__text">
                <?= $item["PREVIEW_TEXT"] ?>
            </div>
        </div>
    </article>
    <?php endforeach; ?>
</div>
<?php endif; ?>
<?php
// Выводим пагинацию в стиле оригинальной верстки
if (!empty($arResult["NAV_RESULT"]) && $arResult["NAV_RESULT"]->NavPageCount > 1):
    $sprite = "/assets/fastonline_static-main/docs/assets/sprite.svg";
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
<div class="tab-hidden">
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

