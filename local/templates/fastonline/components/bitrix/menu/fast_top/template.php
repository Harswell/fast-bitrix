<?php if (!defined("B_PROLOG_INCLUDED") || B_PROLOG_INCLUDED !== true) die();
/** @var array $arResult */
?>
<nav class="nav header__nav">
    <ul class="nav__list">
        <?php foreach ($arResult as $item): ?>
            <li class="<?= $item["SELECTED"] ? "active" : "" ?>">
                <a class="nav__link" href="<?= $item["LINK"] ?>">
                    <span><?= $item["TEXT"] ?></span>
                </a>
            </li>
        <?php endforeach; ?>
    </ul>
</nav>

