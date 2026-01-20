<?php if (!defined("B_PROLOG_INCLUDED") || B_PROLOG_INCLUDED !== true) die(); ?>
<?php
/** @var array $arResult */
/** @var CBitrixComponentTemplate $this */
/** @var PageNavigationComponent $component */
$component = $this->getComponent();
$sprite = "/assets/fastonline_static-main/docs/assets/sprite.svg";

if (isset($arResult["NavPageCount"]) && $arResult["NavPageCount"] > 1): ?>
<div class="tab-hidden">
    <nav class="pagination centered">
        <?php
        $currentPage = (int)$arResult["NavPageNomer"];
        $totalPages = (int)$arResult["NavPageCount"];
        
        $buildLink = function($page) use ($component, $arResult) {
            if ($page == 1) {
                return $arResult["URL"];
            }
            return $component->replaceUrlTemplate($page);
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

