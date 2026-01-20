<?php if (!defined("B_PROLOG_INCLUDED") || B_PROLOG_INCLUDED !== true) die(); ?>
<?php if (!empty($arResult["ITEMS"])): ?>
<?php $sprite = "/assets/fastonline_static-main/docs/assets/sprite.svg"; ?>
<section class="section triggered mb-145 mbm-30">
    <div class="container">
        <div class="section__header section__header-justify mb-75 mbm-15">
            <h2 class="title"><?= GetMessage("FAST_BLOG_TITLE") ?: "Лучшие новости из блога"; ?></h2>
            <?php if (!empty($arParams["ALL_LINK"])): ?>
                <a class="button button--outline button--hover-transl tab-hidden" href="<?= $arParams["ALL_LINK"] ?>" target="_blank">
                    <span><?= GetMessage("FAST_BLOG_ALL") ?: "Смотреть другие посты"; ?></span>
                    <svg class="button__icon button__icon--arrow">
                        <use xlink:href="<?= $sprite ?>#icon-arrow-min"></use>
                    </svg>
                </a>
            <?php endif; ?>
        </div>

        <div class="block-news">
            <div class="block-news__inner">
                <?php foreach ($arResult["ITEMS"] as $index => $item):
                    $props = $item["PROPERTIES"];
                    $classes = "card card-news block-news__item";
                    if ($index === 1) { $classes .= " block-news__item--extra"; }
                    if ($index === 2) { $classes .= " block-news__item--md"; }
                    ?>
                    <a class="<?= $classes ?>" href="<?= $item["DETAIL_PAGE_URL"] ?: "#" ?>" target="_blank">
                        <div class="card-news__top<?= $index === 1 ? " block-news__item--extra-top" : "" ?>">
                            <button class="card-news__top-icon" type="button">
                                <svg>
                                    <use xlink:href="<?= $sprite ?>#icon-arrow"></use>
                                </svg>
                            </button>
                            <?php if ($item["PREVIEW_PICTURE"]["SRC"]): ?>
                                <picture class="card-news__top-pic">
                                    <img src="<?= $item["PREVIEW_PICTURE"]["SRC"] ?>" alt="<?= $item["NAME"] ?>">
                                </picture>
                            <?php endif; ?>
                        </div>
                        <div class="card-news__bottom<?= $index === 1 ? " block-news__item--extra-bottom" : "" ?>">
                            <?php if (!empty($props["TYPE"]["VALUE"])): ?>
                                <div class="card-news__type"><?= $props["TYPE"]["VALUE"] ?></div>
                            <?php endif; ?>
                            <div class="card__text-bold card-news__title"><?= $item["NAME"] ?></div>
                        </div>
                    </a>
                <?php endforeach; ?>
            </div>

            <?php if (!empty($arParams["ALL_LINK"])): ?>
                <a class="button button--outline button--mob-wide button--hover-transl centered tab-visible" href="<?= $arParams["ALL_LINK"] ?>" target="_blank">
                    <span><?= GetMessage("FAST_BLOG_ALL") ?: "Смотреть другие посты"; ?></span>
                    <svg class="button__icon button__icon--arrow">
                        <use xlink:href="<?= $sprite ?>#icon-arrow-min"></use>
                    </svg>
                </a>
            <?php endif; ?>
        </div>
    </div>
</section>
<?php endif; ?>

