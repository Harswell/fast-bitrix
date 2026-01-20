<?php if (!defined("B_PROLOG_INCLUDED") || B_PROLOG_INCLUDED !== true) die(); ?>
<?php if (!empty($arResult["ITEMS"])): ?>
<?php $sprite = "/assets/fastonline_static-main/docs/assets/sprite.svg"; ?>
<section class="section triggered triggered--from-right mb-20 mbm-35">
    <div class="container">
        <div class="section__header section__header--centered mb-80 mbm-25">
            <h2 class="title mb-15"><?= GetMessage("FAST_REVIEWS_TITLE") ?: "Оптимизируйте свой бизнес <br class=\"mob-hidden\">вместе с нами"; ?></h2>
            <p class="title__subtitle mb-35"><?= GetMessage("FAST_REVIEWS_SUBTITLE") ?: "Ознакомьтесь с самыми популярными шаблонами веб-сайтов недели. Они стоят вашего внимания"; ?></p>
            <a class="button button--fill button--wide mb-15" href="/services/"><?= GetMessage("FAST_REVIEWS_SERVICES") ?: "Смотреть все услуги"; ?></a>
            <a class="button button--light button--wide" data-fancybox href="#modalRewiew"><?= GetMessage("FAST_REVIEWS_LEAVE") ?: "Оставить отзыв"; ?></a>
        </div>

        <div class="columns align-items-end block-upper">
            <div class="columns__col--3 columns__col-laptop--12 columns__col-tab--6 columns__col-mob--12">
                <a class="card-ofr card-ofr--big" href="/reviews/" target="_blank">
                    <div class="card-ofr--big__icon-bg card-ofr__icon-bg">
                        <svg><use xlink:href="<?= $sprite ?>#icon-three-round-line"></use></svg>
                    </div>
                    <div class="card-ofr--big__content card-ofr__content">
                        <div class="card-ofr--big__title card-ofr__title">
                            <svg><use xlink:href="<?= $sprite ?>#icon-arrow"></use></svg>
                            <span><?= GetMessage("FAST_REVIEWS_VIEW") ?: "Смотреть отзывы о нас"; ?></span>
                        </div>
                        <div class="card-ofr--big__text card-ofr__text"><?= GetMessage("FAST_REVIEWS_VIEW_TEXT") ?: "Посмотреть все отзывы или оставить свой отзыв можете здесь"; ?></div>
                    </div>
                </a>
            </div>

            <div class="columns__col--3 columns__col-laptop--4 columns__col-tab--6 columns__col-mob--12">
                <a class="card-ofr" style="--rotate: -3.22deg;  --translateX: 0" href="/catalog/" target="_blank">
                    <div class="card-ofr__icon-bg">
                        <svg><use xlink:href="<?= $sprite ?>#icon-star-bubble"></use></svg>
                    </div>
                    <div class="card-ofr__content">
                        <div class="card-ofr__title"><?= GetMessage("FAST_REVIEWS_STAT1_TITLE") ?: "350+ <br class=\"mob-hidden\">шаблонов"; ?></div>
                        <div class="card-ofr__text"><?= GetMessage("FAST_REVIEWS_STAT1_TEXT") ?: "Мы постоянно пополняем коллекцию шаблонов для своих клиентов"; ?></div>
                    </div>
                </a>
            </div>

            <div class="columns__col--2 columns__col-laptop--4 columns__col-tab--6 columns__col-mob--12">
                <a class="card-ofr card-ofr--green" style="--rotate: 2.33deg; --translateX: 10px" href="/contacts/" target="_blank">
                    <div class="card-ofr--green__icon-bg card-ofr__icon-bg">
                        <svg><use xlink:href="<?= $sprite ?>#icon-multipoint-star"></use></svg>
                    </div>
                    <div class="card-ofr__content">
                        <div class="card-ofr__title"><?= GetMessage("FAST_REVIEWS_STAT2_TITLE") ?: "85% довольных клиентов"; ?></div>
                        <div class="card-ofr__text"><?= GetMessage("FAST_REVIEWS_STAT2_TEXT") ?: "Станьте одним из них"; ?></div>
                    </div>
                </a>
            </div>

            <div class="columns__col--4 columns__col-laptop--4 columns__col-tab--6 columns__col-mob--12">
                <div class="card-ofr card-ofr--extra-big" style="--rotate: 3.88deg; --translateX: 29px">
                    <picture class="card-ofr__picture-bg">
                        <img src="/assets/fastonline_static-main/docs/assets/images/img-2.jpg" alt="">
                    </picture>
                </div>
            </div>
        </div>
    </div>
</section>
<?php endif; ?>

