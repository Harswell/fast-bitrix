<?php if (!defined("B_PROLOG_INCLUDED") || B_PROLOG_INCLUDED !== true) die(); ?>
<ul class="nav__list footer__nav-list">
    <?php foreach ($arResult as $item): ?>
        <li>
            <a class="nav__link" href="<?= $item["LINK"] ?>">
                <span><?= $item["TEXT"] ?></span>
            </a>
        </li>
    <?php endforeach; ?>
</ul>

