<?php if (!defined("B_PROLOG_INCLUDED") || B_PROLOG_INCLUDED !== true) die(); ?>
<?php if ($arResult["ITEMS"]): ?>
<?php $sprite = "/assets/fastonline_static-main/docs/assets/sprite.svg"; ?>
<section class="section section--color pt-120 pb-120 mb-120 ptm-30 pbm-30 mbm-35">
    <div class="triggered triggered--from-left">
        <div class="container">
            <div class="columns">
                <div class="columns__col--4 columns__row--2 columns__col-laptop--7 columns__col-mob--12">
                    <div class="section__header section__header--vert-centered pb-20">
                        <h2 class="title mb-20 mbm-15"><?= GetMessage("FAST_SERVICES_TITLE") ?: "Услуги"; ?></h2>
                        <p class="title__subtitle mb-50 mbm-0"><?= GetMessage("FAST_SERVICES_SUBTITLE") ?: "Таким образом постоянный количественный рост и сфера нашей активности способствует подготовки и"; ?></p>
                        <a class="button button--fill button--hover-rotate laptop-hidden" href="/services/">
                            <span><?= GetMessage("FAST_SERVICES_ALL") ?: "Все услуги"; ?></span>
                            <svg class="button__icon button__icon--arrow">
                                <use xlink:href="<?= $sprite ?>#icon-arrow"></use>
                            </svg>
                        </a>
                    </div>
                </div>
                <?php foreach ($arResult["ITEMS"] as $item): 
                    $props = $item["PROPERTIES"]; ?>
                    <div class="columns__col--4 columns__col-laptop--6 columns__col-mob--12">
                        <div class="card card-srv">
                            <div class="card-srv__top">
                                <div class="card__text-bold"><?= $item["NAME"] ?></div>
                                <div class="editor card-srv__text">
                                    <p><?= $item["PREVIEW_TEXT"] ?></p>
                                </div>
                            </div>
                            <div class="card-srv__bottom">
                                <?php if ($props["PRICE"]["VALUE"]): ?>
                                    <div class="card__text-bold"><?= $props["PRICE"]["VALUE"] ?></div>
                                <?php endif; ?>
                                <a class="button button--light card-srv__button" href="<?= $props["BTN_LINK"]["VALUE"] ?: $item["DETAIL_PAGE_URL"] ?>">
                                    <?= $props["BTN_TEXT"]["VALUE"] ?: GetMessage("FAST_SERVICES_BTN") ?: "Оставить заявку"; ?>
                                </a>
                            </div>
                        </div>
                    </div>
                <?php endforeach; ?>
                <div class="columns__col-laptop--12 laptop-visible">
                    <a class="button button--fill button--mob-wide button--hover-rotate centered" href="/services/">
                        <span><?= GetMessage("FAST_SERVICES_ALL") ?: "Все услуги"; ?></span>
                        <svg class="button__icon button__icon--arrow">
                            <use xlink:href="<?= $sprite ?>#icon-arrow"></use>
                        </svg>
                    </a>
                </div>
            </div>
        </div>
    </div>
</section>
<?php endif; ?>

