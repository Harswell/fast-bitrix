<?php if (!defined("B_PROLOG_INCLUDED") || B_PROLOG_INCLUDED !== true) die();

/** @var array $arParams */
/** @var array $arResult */
/** @var CBitrixComponentTemplate $this */

if (empty($arResult["ITEMS"])) {
    return;
}

$this->addExternalCss($this->GetFolder() . "/style.css");
?>

<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600&display=swap" rel="stylesheet">

<div class="blog-page-wrapper">
    <div class="blog-container">
        <div class="blog-wrapper">
            <!-- Tabs -->
            <div class="blog-tabs">
                <button type="button" class="blog-tab active" data-category="Все">Все</button>
                <?php foreach ($arResult["ALL_CATEGORIES"] as $cat): ?>
                    <?php if ($cat !== "Все"): ?>
                        <button type="button" class="blog-tab" data-category="<?= htmlspecialchars($cat) ?>">
                            <?= htmlspecialchars($cat) ?>
                        </button>
                    <?php endif; ?>
                <?php endforeach; ?>
            </div>

            <!-- Cards Grid -->
            <div class="blog-cards-grid">
                <?php 
                foreach ($arResult["ITEMS"] as $arItem): 
                ?>
                    <a href="<?= $arItem["DETAIL_PAGE_URL"] ?>" class="blog-card" data-category="<?= htmlspecialchars($arItem["FILTER_CATEGORY"]) ?>">
                        <div class="blog-card-image-wrapper">
                            <?php if ($arItem["PREVIEW_PICTURE_SRC"]): ?>
                                <img src="<?= $arItem["PREVIEW_PICTURE_SRC"] ?>" alt="<?= htmlspecialchars($arItem["NAME"]) ?>" class="blog-card-image">
                            <?php endif; ?>
                        </div>
                        <div class="blog-card-content">
                            <div class="blog-card-header">
                                <div class="blog-card-meta">
                                    <span class="blog-card-category"><?= htmlspecialchars($arItem["CATEGORY"]) ?></span>
                                    <span class="blog-card-date"><?= htmlspecialchars($arItem["FORMATTED_DATE"]) ?></span>
                                </div>
                                <h3 class="blog-card-title <?= $arItem["IS_HIGHLIGHT"] ? "highlight" : "" ?>"><?= htmlspecialchars(trim($arItem["NAME"])) ?></h3>
                            </div>
                        </div>
                        <div class="blog-card-time">
                            <img src="http://localhost:3845/assets/<?= $arItem["IS_HIGHLIGHT"] ? "79e21da3c189cb687dc32a14783138c29808b9d4.svg" : "7a2d4f1fb533232ea7f23b8639269593f814e30f.svg" ?>" alt="Time" class="blog-time-icon">
                            <span class="blog-time-text <?= $arItem["IS_HIGHLIGHT"] ? "highlight" : "" ?>">7 минут</span>
                        </div>
                    </a>
                <?php endforeach; ?>
            </div>

            <!-- Pagination Section -->
            <div class="blog-pagination-wrapper">
                <?php if (!empty($arParams["SHOW_MORE_BUTTON"]) && $arParams["SHOW_MORE_BUTTON"] == "Y"): ?>
                    <button class="blog-show-more-btn" onclick="loadMore()">Показать еще +10</button>
                <?php endif; ?>
                <?php if (!empty($arResult["NAV_STRING"])): ?>
                    <div class="blog-pagination">
                        <?= $arResult["NAV_STRING"] ?>
                    </div>
                <?php endif; ?>
            </div>
        </div>
    </div>
</div>

<script>
(function() {
    const tabs = document.querySelectorAll('.blog-tab');
    const cards = document.querySelectorAll('.blog-card');
    
    tabs.forEach(function(tab) {
        tab.addEventListener('click', function() {
            const selectedCategory = this.getAttribute('data-category');
            
            // Обновляем активную вкладку
            tabs.forEach(function(t) {
                t.classList.remove('active');
            });
            this.classList.add('active');
            
            // Фильтруем карточки
            cards.forEach(function(card) {
                const cardCategory = card.getAttribute('data-category');
                
                if (selectedCategory === 'Все' || cardCategory === selectedCategory) {
                    card.style.display = '';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
})();
</script>
