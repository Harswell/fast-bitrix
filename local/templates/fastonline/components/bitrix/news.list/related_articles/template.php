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

<div class="related-articles-wrapper">
    <div class="related-articles-container">
        <div class="related-articles-header">
            <h2 class="related-articles-title">Может быть интересно</h2>
            <a href="/blog/" class="related-articles-show-all">
                Показать все
            </a>
        </div>

        <!-- Cards Grid -->
        <div class="related-articles-grid">
            <?php 
            foreach ($arResult["ITEMS"] as $arItem): 
            ?>
                <a href="<?= $arItem["DETAIL_PAGE_URL"] ?>" class="related-article-card">
                    <div class="related-article-image-wrapper">
                        <?php if ($arItem["PREVIEW_PICTURE_SRC"]): ?>
                            <img src="<?= $arItem["PREVIEW_PICTURE_SRC"] ?>" alt="<?= htmlspecialchars($arItem["NAME"]) ?>" class="related-article-image">
                        <?php endif; ?>
                    </div>
                    <div class="related-article-content">
                        <div class="related-article-header">
                            <div class="related-article-meta">
                                <span class="related-article-category"><?= htmlspecialchars($arItem["CATEGORY"]) ?></span>
                                <span class="related-article-date"><?= htmlspecialchars($arItem["FORMATTED_DATE"]) ?></span>
                            </div>
                            <h3 class="related-article-title <?= $arItem["IS_HIGHLIGHT"] ? "highlight" : "" ?>"><?= htmlspecialchars(trim($arItem["NAME"])) ?></h3>
                        </div>
                        <div class="related-article-time">
                            <img src="http://localhost:3845/assets/<?= $arItem["IS_HIGHLIGHT"] ? "79e21da3c189cb687dc32a14783138c29808b9d4.svg" : "7a2d4f1fb533232ea7f23b8639269593f814e30f.svg" ?>" alt="Time" class="related-article-time-icon">
                            <span class="related-article-time-text <?= $arItem["IS_HIGHLIGHT"] ? "highlight" : "" ?>"><?= htmlspecialchars($arItem["READING_TIME"]) ?></span>
                        </div>
                    </div>
                </a>
            <?php endforeach; ?>
        </div>
    </div>
</div>
