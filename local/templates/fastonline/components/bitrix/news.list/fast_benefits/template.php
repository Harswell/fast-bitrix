<?php if (!defined("B_PROLOG_INCLUDED") || B_PROLOG_INCLUDED !== true) die(); ?>
<?php if ($arResult["ITEMS"]): ?>
<?php $sprite = "/assets/fastonline_static-main/docs/assets/sprite.svg"; ?>
<?php $imgBase = "/assets/fastonline_static-main/docs/assets/images"; ?>
<section class="section section--color section__has-bg mb-120 pt-170 pb-100 ptm-25 pbm-30 mbm-30">
    <svg class="section__icon-bg">
        <use xlink:href="<?= $sprite ?>#icon-vortex"></use>
    </svg>
    <div class="section__content triggered triggered--from-left">
        <div class="container">
            <div class="columns block-img mb-35 mbm-30">
                <div class="columns__col--6 columns__col-tab--12 block-img__content">
                    <div class="section__header">
                        <h2 class="title mb-20 mbm-15"><span class="uppercase">fast.<strong class="title--accent">online</strong></span> - это маркетплейс готовых решений для вашего бизнеса</h2>
                        <div class="title__subtitle mb-30 mbm-0">
                            <?= GetMessage("FAST_BENEFITS_SUBTITLE") ?: "Тут текст про то на чем мы делаем шаблоны. Wordpress, Bitrix, Joomla, Opencart"; ?>
                        </div>
                    </div>
                </div>
                <div class="columns__col--6 tab-hidden">
                    <picture class="block-img__picture">
                        <img src="<?= $imgBase ?>/icon-stack.svg" alt="stack">
                    </picture>
                </div>
            </div>
            <div class="columns gap-mob-55">
                <?php foreach ($arResult["ITEMS"] as $item):
                    $icon = $item["PROPERTIES"]["ICON"]["FILE_VALUE"];
                    $rotate = rand(-6, 6);
                    ?>
                    <div class="columns__col--3 columns__col-tab--6 columns__col-mob--12">
                        <div class="card card-mini">
                            <span class="card-mini__icon" style="--rotate:<?= $rotate ?>deg">
                                <?php if ($icon && $icon["SRC"]): ?>
                                    <img src="<?= $icon["SRC"] ?>" alt="<?= $item["NAME"] ?>">
                                <?php else: ?>
                                    <svg><use xlink:href="<?= $sprite ?>#icon-fire"></use></svg>
                                <?php endif; ?>
                            </span>
                            <div class="card__text-bold card-mini__title"><?= $item["NAME"] ?></div>
                            <div class="card-mini__text"><?= $item["PREVIEW_TEXT"] ?></div>
                        </div>
                    </div>
                <?php endforeach; ?>
            </div>
        </div>
    </div>
</section>
<?php endif; ?>

