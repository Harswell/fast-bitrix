<?php if (!defined("B_PROLOG_INCLUDED") || B_PROLOG_INCLUDED !== true) die(); ?>
<?php if (!empty($arResult["ITEMS"])): ?>
<?php $sprite = "/assets/fastonline_static-main/docs/assets/sprite.svg"; ?>
<section class="section triggered mb-90 mbm-30">
    <div class="container">
        <div class="section__header section__header--centered mb-80 mbm-25">
            <h2 class="title mb-20 mbm-15"><?= GetMessage("FAST_STEPS_TITLE") ?: "Как это работает?"; ?></h2>
            <p class="title__subtitle"><?= GetMessage("FAST_STEPS_SUBTITLE") ?: "Мы предлагаем вам 2 способа работы с нами, выберите один из них"; ?></p>
        </div>

        <!-- Desktop tabs -->
        <div class="tabs tabs-card mob-hidden" data-tabs-container>
            <div class="columns">
                <div class="columns__col--6 columns__col-mob--12 order-mob--1">
                    <div class="tabs__trigger tabs-card__trigger active" data-tabs-trigger data-tabs="tab-1">
                        <div class="tabs-card__icon">
                            <svg><use xlink:href="<?= $sprite ?>#icon-lightning"></use></svg>
                        </div>
                        <div class="tabs-card__content">
                            <p class="tabs-card__title"><?= GetMessage("FAST_STEPS_HAS_SITE") ?: "У меня уже <strong>есть сайт</strong>"; ?></p>
                            <p class="tabs-card__text"><?= GetMessage("FAST_STEPS_HAS_SITE_TEXT") ?: "Хочу заказать услуги по доработкам своего сайта"; ?></p>
                        </div>
                        <div class="tabs-card__trigger-icon">
                            <svg><use xlink:href="<?= $sprite ?>#icon-arrow-extra-min"></use></svg>
                        </div>
                    </div>
                </div>
                <div class="columns__col--6 columns__col-mob--12 order-mob--3">
                    <div class="tabs__trigger tabs-card__trigger" data-tabs-trigger data-tabs="tab-2">
                        <div class="tabs-card__icon">
                            <svg><use xlink:href="<?= $sprite ?>#icon-hash"></use></svg>
                        </div>
                        <div class="tabs-card__content">
                            <p class="tabs-card__title"><?= GetMessage("FAST_STEPS_NO_SITE") ?: "У меня еще <strong>нет сайта</strong>"; ?></p>
                            <p class="tabs-card__text"><?= GetMessage("FAST_STEPS_NO_SITE_TEXT") ?: "Хочу заказать шаблон нового сайта"; ?></p>
                        </div>
                        <div class="tabs-card__trigger-icon">
                            <svg><use xlink:href="<?= $sprite ?>#icon-arrow-extra-min"></use></svg>
                        </div>
                    </div>
                </div>

                <div class="columns__col--12 order-mob--2">
                    <ul class="tabs__list tabs-card__list">
                        <li class="tabs__item tabs-card__item active" id="tab-1" data-tabs-list>
                            <?php foreach ($arResult["ITEMS"] as $index => $item): ?>
                                <div class="card-mini card-mini--centered card-mini--arrow tabs-card__item-inner">
                                    <span class="card-mini__count"><?= $index + 1 ?></span>
                                    <div class="card-mini__text"><?= $item["PREVIEW_TEXT"] ?></div>
                                </div>
                            <?php endforeach; ?>
                        </li>
                        <li class="tabs__item tabs-card__item" id="tab-2" data-tabs-list>
                            <div class="card-mini card-mini--centered card-mini--arrow tabs-card__item-inner">
                                <span class="card-mini__count">1</span>
                                <div class="card-mini__text"><?= GetMessage("FAST_STEPS_ALT_1") ?: "Мы не придумали что тут написать"; ?></div>
                            </div>
                            <div class="card-mini card-mini--centered card-mini--arrow tabs-card__item-inner">
                                <span class="card-mini__count">2</span>
                                <div class="card-mini__text"><?= GetMessage("FAST_STEPS_ALT_2") ?: "Но клиенты нам нужны"; ?></div>
                            </div>
                            <div class="card-mini card-mini--centered card-mini--arrow tabs-card__item-inner">
                                <span class="card-mini__count">3</span>
                                <div class="card-mini__text"><?= GetMessage("FAST_STEPS_ALT_3") ?: "Мы вам понравимся. Честно-честно!"; ?></div>
                            </div>
                            <div class="card-mini card-mini--centered tabs-card__item-inner">
                                <span class="card-mini__count">4</span>
                                <div class="card-mini__text"><?= GetMessage("FAST_STEPS_ALT_4") ?: "Напишите нам (´｡• ω •｡`)"; ?></div>
                            </div>
                        </li>
                    </ul>
                </div>
            </div>
        </div>

        <!-- Mobile accordion -->
        <div class="collapse tabs-card only-mobile" data-collapse data-duration="700">
            <div class="collapse__wrapper">
                <div class="collapse__item" data-collapse-item>
                    <div class="collapse__trigger tabs-card__trigger active" data-collapse-trigger>
                        <div class="tabs-card__icon">
                            <svg><use xlink:href="<?= $sprite ?>#icon-lightning"></use></svg>
                        </div>
                        <div class="tabs-card__content">
                            <p class="tabs-card__title"><?= GetMessage("FAST_STEPS_HAS_SITE") ?: "У меня уже <strong>есть сайт</strong>"; ?></p>
                            <p class="tabs-card__text"><?= GetMessage("FAST_STEPS_HAS_SITE_TEXT") ?: "Хочу заказать услуги по доработкам своего сайта"; ?></p>
                        </div>
                        <div class="tabs-card__trigger-icon active" data-collapse-icon>
                            <svg><use xlink:href="<?= $sprite ?>#icon-arrow-extra-min"></use></svg>
                        </div>
                    </div>
                    <div class="collapse__content collapse-show" data-collapse-content>
                        <div class="collapse__inner">
                            <ul class="tabs-card__list">
                                <?php foreach ($arResult["ITEMS"] as $index => $item): ?>
                                    <li class="card-mini card-mini--centered card-mini--arrow tabs-card__item-inner">
                                        <span class="card-mini__count"><?= $index + 1 ?></span>
                                        <div class="card-mini__text"><?= $item["PREVIEW_TEXT"] ?></div>
                                    </li>
                                <?php endforeach; ?>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
            <div class="collapse__wrapper">
                <div class="collapse__item" data-collapse-item>
                    <div class="collapse__trigger tabs-card__trigger" data-collapse-trigger>
                        <div class="tabs-card__icon">
                            <svg><use xlink:href="<?= $sprite ?>#icon-hash"></use></svg>
                        </div>
                        <div class="tabs-card__content">
                            <p class="tabs-card__title"><?= GetMessage("FAST_STEPS_NO_SITE") ?: "У меня еще <strong>нет сайта</strong>"; ?></p>
                            <p class="tabs-card__text"><?= GetMessage("FAST_STEPS_NO_SITE_TEXT") ?: "Хочу заказать шаблон нового сайта"; ?></p>
                        </div>
                        <div class="tabs-card__trigger-icon" data-collapse-icon>
                            <svg><use xlink:href="<?= $sprite ?>#icon-arrow-extra-min"></use></svg>
                        </div>
                    </div>
                    <div class="collapse__content" data-collapse-content>
                        <div class="collapse__inner">
                            <ul class="tabs-card__list">
                                <li class="card-mini card-mini--centered card-mini--arrow tabs-card__item-inner">
                                    <span class="card-mini__count">1</span>
                                    <div class="card-mini__text"><?= GetMessage("FAST_STEPS_ALT_1") ?: "Мы не придумали что тут написать"; ?></div>
                                </li>
                                <li class="card-mini card-mini--centered card-mini--arrow tabs-card__item-inner">
                                    <span class="card-mini__count">2</span>
                                    <div class="card-mini__text"><?= GetMessage("FAST_STEPS_ALT_2") ?: "Но клиенты нам нужны"; ?></div>
                                </li>
                                <li class="card-mini card-mini--centered card-mini--arrow tabs-card__item-inner">
                                    <span class="card-mini__count">3</span>
                                    <div class="card-mini__text"><?= GetMessage("FAST_STEPS_ALT_3") ?: "Мы вам понравимся. Честно-честно!"; ?></div>
                                </li>
                                <li class="card-mini card-mini--centered tabs-card__item-inner">
                                    <span class="card-mini__count">4</span>
                                    <div class="card-mini__text"><?= GetMessage("FAST_STEPS_ALT_4") ?: "Напишите нам (´｡• ω •｡`)"; ?></div>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>
<?php endif; ?>

