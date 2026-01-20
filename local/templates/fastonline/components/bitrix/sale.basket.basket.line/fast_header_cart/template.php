<?php if (!defined("B_PROLOG_INCLUDED") || B_PROLOG_INCLUDED !== true) die(); ?>
<span class="cart__count"><?= (int)$arResult["NUM_PRODUCTS"]; ?></span>
<svg class="header__toolbar-icon">
    <use xlink:href="<?= SITE_TEMPLATE_PATH ?>/assets/sprite/sprite.svg#icon-cart"></use>
</svg>

