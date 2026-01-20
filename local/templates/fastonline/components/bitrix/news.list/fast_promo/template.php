<?php if (!defined("B_PROLOG_INCLUDED") || B_PROLOG_INCLUDED !== true) die(); ?>
<?php if (!empty($arResult["ITEMS"])): ?>
<?php $sprite = "/assets/fastonline_static-main/docs/assets/sprite.svg"; ?>
<?php $item = $arResult["ITEMS"][0]; $props = $item["PROPERTIES"]; ?>
<section class="section triggered mb-80 mbm-40">
    <div class="container">
        <div class="columns block-img">
            <div class="columns__col--6 columns__col-tab--12 block-img__content">
                <div class="section__header">
                    <?php
                    $title = $item["NAME"];
                    $highlight = $props["HIGHLIGHT"]["VALUE"] ?: "1500 бонусов";
                    if ($highlight && stripos($title, $highlight) !== false) {
                        $title = preg_replace(
                            '/'.preg_quote($highlight, '/').'/ui',
                            '<span class="decor decor--outline">'.$highlight.'</span>',
                            $title,
                            1
                        );
                    }
                    ?>
                    <h2 class="title mb-20 mbm-15"><?= $title ?></h2>
                    <?php if ($item["DETAIL_TEXT"]): ?>
                        <div class="title__subtitle mb-30"><?= $item["DETAIL_TEXT"] ?></div>
                    <?php endif; ?>
                    <a class="button button--fill-second button--hover-transl button--mob-wide" href="<?= $props["BTN_LINK"]["VALUE"] ?: "#" ?>">
                        <span><?= $props["BTN_TEXT"]["VALUE"] ?: GetMessage("FAST_PROMO_BTN") ?: "Хочу бонус"; ?></span>
                        <svg class="button__icon button__icon--arrow">
                            <use xlink:href="<?= $sprite ?>#icon-arrow-min"></use>
                        </svg>
                    </a>
                </div>
            </div>
            <div class="columns__col--6 columns__col-tab--12">
                <picture class="block-img__picture block-img__picture-laptop">
                    <svg>
                        <use xlink:href="<?= $sprite ?>#icon-laptop"></use>
                    </svg>
                </picture>
            </div>
        </div>
    </div>
</section>
<?php endif; ?>

