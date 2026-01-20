<?php if (!defined("B_PROLOG_INCLUDED") || B_PROLOG_INCLUDED !== true) die(); ?>
<?php if ($arResult["ITEMS"]): ?>
<div class="collapse answer" data-collapse data-duration="700">
    <?php foreach ($arResult["ITEMS"] as $index => $item): ?>
        <div class="collapse__wrapper answer__wrapper">
            <div class="collapse__item" data-collapse-item>
                <div class="collapse__trigger answer__trigger <?= $index === 0 ? "active" : "" ?>" data-collapse-trigger>
                    <p><?= $item["NAME"] ?></p>
                    <span class="answer__button <?= $index === 0 ? "active" : "" ?>" data-collapse-icon></span>
                </div>
                <div class="collapse__content <?= $index === 0 ? "collapse-show" : "" ?>" data-collapse-content>
                    <div class="collapse__inner answer__inner">
                        <p><?= $item["DETAIL_TEXT"] ?></p>
                    </div>
                </div>
            </div>
        </div>
    <?php endforeach; ?>
</div>
<?php endif; ?>
