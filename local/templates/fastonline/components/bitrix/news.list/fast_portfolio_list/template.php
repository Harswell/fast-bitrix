<?php if (!defined("B_PROLOG_INCLUDED") || B_PROLOG_INCLUDED !== true) die();
/** @var array $arParams */
/** @var array $arResult */
/** @var CBitrixComponentTemplate $this */

if (empty($arResult["ITEMS"])) {
    return;
}

$this->addExternalCss($this->GetFolder() . "/style.css");

$defaultImage = $arResult["DEFAULT_IMAGE"] ?? "/assets/fastonline_static-main/docs/assets/images/preview-1.png";
?>
<div class="portfolio-list">
    <div class="portfolio-tabs">
        <button class="portfolio-tabs__item active" type="button" data-category="Все">Все</button>
        <?php if (!empty($arResult["ALL_CATEGORIES"])): ?>
            <?php foreach ($arResult["ALL_CATEGORIES"] as $category): ?>
                <?php if ($category !== "Все"): ?>
                    <button class="portfolio-tabs__item" type="button" data-category="<?= htmlspecialchars($category) ?>">
                        <?= htmlspecialchars($category) ?>
                    </button>
                <?php endif; ?>
            <?php endforeach; ?>
        <?php endif; ?>
    </div>
    <div class="portfolio-grid">
        <?php foreach ($arResult["ITEMS"] as $arItem): ?>
            <?php
            $itemCategories = $arItem["FILTER_CATEGORY"] ?? [];
            if (!is_array($itemCategories)) {
                $itemCategories = [$itemCategories];
            }
            $itemCategories = array_values(array_filter(array_map("trim", $itemCategories)));
            $categoryLabel = !empty($itemCategories) ? implode(", ", $itemCategories) : "";
            $categoryData = !empty($itemCategories) ? implode("|", $itemCategories) : "";
            ?>
            <article class="portfolio-card" data-category="<?= htmlspecialchars($categoryData) ?>">
                <a class="portfolio-card__link" href="<?= $arItem["DETAIL_PAGE_URL"] ?>">
                    <div class="portfolio-card__image">
                        <img src="<?= htmlspecialchars($arItem["PREVIEW_PICTURE_SRC"] ?: $defaultImage) ?>"
                             alt="<?= htmlspecialchars($arItem["NAME"]) ?>">
                    </div>
                    <div class="portfolio-card__content">
                        <span class="portfolio-card__category"><?= htmlspecialchars($categoryLabel) ?></span>
                        <h3 class="portfolio-card__title"><?= htmlspecialchars(trim($arItem["NAME"])) ?></h3>
                    </div>
                </a>
            </article>
        <?php endforeach; ?>
    </div>

    <?php if (!empty($arResult["NAV_STRING"])): ?>
        <div class="portfolio-actions">
            <button class="button button--fill centered" type="button">Показать ещё</button>
        </div>
        <div class="portfolio-pagination mob-hidden">
            <div class="pagination centered">
                <?= $arResult["NAV_STRING"] ?>
            </div>
        </div>
    <?php endif; ?>
</div>

<script>
(function() {
    const tabs = document.querySelectorAll('.portfolio-tabs__item');
    const cards = document.querySelectorAll('.portfolio-card');

    tabs.forEach(function(tab) {
        tab.addEventListener('click', function() {
            const selectedCategory = this.getAttribute('data-category');

            tabs.forEach(function(t) {
                t.classList.remove('active');
            });
            this.classList.add('active');

            cards.forEach(function(card) {
                const cardCategory = card.getAttribute('data-category') || '';
                const cardCategories = cardCategory.split('|').map(function(item) {
                    return item.trim();
                }).filter(Boolean);

                if (selectedCategory === 'Все' || cardCategories.includes(selectedCategory)) {
                    card.style.display = '';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
})();
</script>
