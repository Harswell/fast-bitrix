<?php if (!defined("B_PROLOG_INCLUDED") || B_PROLOG_INCLUDED !== true) die(); ?>
<?php if (!empty($arResult["ITEMS"])): ?>
    <?php $item = $arResult["ITEMS"][0]; ?>
    <?php $sprite = "/assets/fastonline_static-main/docs/assets/sprite.svg"; ?>
    <section class="section intro">
        <div class="container">
            <div class="intro__inner">
                <div class="intro__content">
                    <h1 class="title title--extra intro__title"><?= $item["NAME"] ?></h1>
                    <?php if ($item["DETAIL_TEXT"]): ?>
                        <div class="intro__text"><?= $item["DETAIL_TEXT"] ?></div>
                    <?php endif; ?>
                </div>
                <div class="intro__content">
                    <div class="intro__badge badge badge--light">
                        <svg class="badge__icon badge__icon-text badge--light__icon">
                            <use xlink:href="<?= $sprite ?>#icon-badge-catalog"></use>
                        </svg>
                        <svg class="badge__icon badge__icon-arrow badge--light__icon">
                            <use xlink:href="<?= $sprite ?>#icon-arrow"></use>
                        </svg>
                    </div>
                    <?php if ($item["PREVIEW_PICTURE"]["SRC"]): ?>
                        <picture class="intro__picture">
                            <img src="<?= $item["PREVIEW_PICTURE"]["SRC"] ?>" alt="<?= $item["NAME"] ?>">
                        </picture>
                    <?php else: ?>
                        <picture class="intro__picture">
                            <svg class="intro__picture-main">
                                <use xlink:href="<?= $sprite ?>#icon-cat"></use>
                            </svg>
                        </picture>
                    <?php endif; ?>
                </div>
            </div>
        </div>
    </section>
<?php endif; ?>

