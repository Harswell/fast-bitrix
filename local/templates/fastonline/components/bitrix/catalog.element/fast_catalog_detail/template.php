<?php
if (!defined("B_PROLOG_INCLUDED") || B_PROLOG_INCLUDED !== true) {
    die();
}

$item = $arResult;
$props = $item["PROPERTIES"] ?? [];
$sprite = "/assets/fastonline_static-main/docs/assets/sprite.svg";

// Картинки: галерея или детальная/превью
$gallery = [];
if (!empty($props["GALLERY"]["VALUE"]) && is_array($props["GALLERY"]["VALUE"])) {
    foreach ($props["GALLERY"]["VALUE"] as $fileId) {
        if ($file = CFile::GetFileArray($fileId)) {
            $gallery[] = $file["SRC"];
        }
    }
}
if (empty($gallery) && !empty($item["DETAIL_PICTURE"]["SRC"])) {
    $gallery[] = $item["DETAIL_PICTURE"]["SRC"];
} elseif (empty($gallery) && !empty($item["PREVIEW_PICTURE"]["SRC"])) {
    $gallery[] = $item["PREVIEW_PICTURE"]["SRC"];
}

// Цена
$priceRow = null;
if (!empty($item["ITEM_PRICES"])) {
    $priceRow = $item["ITEM_PRICES"][0];
} elseif (!empty($item["MIN_PRICE"])) {
    $priceRow = $item["MIN_PRICE"];
} elseif (!empty($item["PRICES"])) {
    $priceRow = reset($item["PRICES"]);
}
$priceCurrent = $priceRow["PRINT_PRICE"] ?? $priceRow["PRINT_DISCOUNT_VALUE"] ?? "";
$priceOld = !empty($priceRow["PRINT_BASE_PRICE"]) && $priceRow["PRINT_BASE_PRICE"] !== $priceCurrent
    ? $priceRow["PRINT_BASE_PRICE"] : "";

$rating = (int)($props["RATING"]["VALUE"] ?? 4);
$ratingCount = $props["RATING_COUNT"]["VALUE"] ?? "";
$category = $props["CATEGORY"]["VALUE"] ?? "";

$logo = null;
if (!empty($props["LOGO"]["VALUE"])) {
    $logo = CFile::GetFileArray($props["LOGO"]["VALUE"]);
}

// CMS
$cmsName = $props["CMS"]["VALUE"] ?? "Bitrix";
$cmsLogo = $logo ? $logo["SRC"] : "/assets/fastonline_static-main/docs/assets/images/logo-bitrix.png";

// Дата публикации
$pubDate = $props["DATE"]["VALUE"] ?? $item["ACTIVE_FROM"] ?? $item["DATE_CREATE"] ?? "";
?>

<section class="section mt-30 mb-30 mtm-15 mbm-20">
    <div class="container">
        <?php $APPLICATION->IncludeComponent("bitrix:breadcrumb", "fast_breadcrumb", [
            "START_FROM" => "0",
            "PATH" => "",
            "SITE_ID" => SITE_ID
        ]); ?>
    </div>
</section>

<section class="section mb-50">
    <div class="container">
        <div class="section__header mb-15">
            <h1 class="title"><?= $item["NAME"] ?></h1>
        </div>
        <div class="prod-detail-header">
            <div class="columns">
                <div class="columns__col--5 columns__col-laptop--6 columns__col-tab--12">
                    <div class="prod-detail-header__block">
                        <div class="rating order-tab--1">
                            <div class="rating__stars" data-rating="<?= $rating ?>">
                                <?php for ($i = 0; $i < 5; $i++): ?>
                                    <svg class="rating__stars-icon"><use xlink:href="<?= $sprite ?>#icon-star"></use></svg>
                                <?php endfor; ?>
                            </div>
                            <?php if ($ratingCount !== ""): ?>
                                <div class="rating__count">(<?= $ratingCount ?>)</div>
                            <?php endif; ?>
                        </div>
                        <?php if ($category): ?>
                            <div class="prod-detail-tag order-tab--3"><?= $category ?></div>
                        <?php endif; ?>
                        <button class="prod-detail-fav order-tab--2" type="button" data-fav data-fav-text>
                            <svg><use xlink:href="<?= $sprite ?>#icon-fav"></use></svg>
                            <span data-fav-text-tmpl="В избранном" data-fav-text-remove="В избранное">В избранное</span>
                        </button>
                        <div class="prod-detail-cms tab-visible order-tab--4">
                            <div class="prod-detail-cms__text"><?= $cmsName ?></div>
                            <?php if ($cmsLogo): ?>
                                <picture class="prod-detail-cms__pic">
                                    <img src="<?= $cmsLogo ?>" alt="<?= $cmsName ?>">
                                </picture>
                            <?php endif; ?>
                        </div>
                    </div>
                </div>
                <div class="columns__col--7 columns__col-laptop--6 flex justify-content-end tab-hidden">
                    <div class="prod-detail-header__block">
                        <?php if ($pubDate): ?>
                            <div class="prod-detail-info">Опубликовано:
                                <time datetime="<?= date("Y-m-d", strtotime($pubDate)) ?>"><?= date("d.m.y", strtotime($pubDate)) ?></time>
                            </div>
                        <?php endif; ?>
                        <?php if ($ratingCount !== ""): ?>
                            <div class="prod-detail-info">установили <?= (int)$ratingCount ?> раз</div>
                        <?php endif; ?>
                    </div>
                </div>
            </div>
        </div>

        <div class="columns">
            <div class="columns__col--8 columns__col-laptop--7 columns__col-tab--12">
                <?php if (!empty($gallery)): ?>
                    <div class="slider mb-45 mbm-0">
                        <div class="swiper slider__top" data-slider-top>
                            <div class="swiper-wrapper slider-top__wrapper">
                                <?php foreach ($gallery as $index => $src): ?>
                                    <div class="swiper-slide">
                                        <div class="slider__top-slide">
                                            <a class="prod-detail-slide" href="<?= $src ?>" data-swiper-slide-index="<?= $index + 1 ?>"
                                               data-fancybox="swiper-gallery" data-type="image">
                                                <img src="<?= $src ?>" alt="<?= $item["NAME"] ?>">
                                            </a>
                                        </div>
                                    </div>
                                <?php endforeach; ?>
                            </div>
                            <div class="slider__controls slider__controls--absolute mob-hidden">
                                <button class="slider__button slider__button--prev" data-slider-prev>
                                    <svg><use xlink:href="<?= $sprite ?>#icon-arrow-min"></use></svg>
                                </button>
                                <button class="slider__button slider__button--next" data-slider-next>
                                    <svg><use xlink:href="<?= $sprite ?>#icon-arrow-min"></use></svg>
                                </button>
                            </div>
                            <div class="slider__pagination" data-slider-pagination></div>
                        </div>
                        <div class="swiper slider__bottom" data-slider-bottom>
                            <div class="swiper-wrapper slider-bottom__wrapper">
                                <?php foreach ($gallery as $index => $src): ?>
                                    <div class="swiper-slide">
                                        <div class="slider-bottom__slide">
                                            <div class="prod-detail-slide-thumb" data-swiper-slide-index="<?= $index + 1 ?>">
                                                <img src="<?= $src ?>" alt="<?= $item["NAME"] ?>">
                                            </div>
                                        </div>
                                    </div>
                                <?php endforeach; ?>
                            </div>
                        </div>
                    </div>
                <?php endif; ?>

                <div class="tabs prod-detail-tabs tab-hidden" data-tabs-container>
                    <div class="tabs__controls prod-detail-tabs__controls">
                        <div class="tabs__trigger prod-detail-tabs__trigger active" data-tabs-trigger data-tabs="tab-1">
                            <p>Описание</p>
                        </div>
                        <div class="tabs__trigger prod-detail-tabs__trigger" data-tabs-trigger data-tabs="tab-2">
                            <p>Список страниц</p>
                        </div>
                    </div>
                    <ul class="tabs__list">
                        <li class="tabs__item active" id="tab-1" data-tabs-list>
                            <div class="prod-detail-tabs__inner">
                                <?= $item["DETAIL_TEXT"] ?: $item["PREVIEW_TEXT"] ?>
                            </div>
                        </li>
                        <li class="tabs__item" id="tab-2" data-tabs-list>
                            <div class="prod-detail-tabs__inner">
                                <ol class="list list--numbered">
                                    <li>Главная</li>
                                    <li>Каталог</li>
                                    <li>Детальная страница товара</li>
                                    <li>О нас</li>
                                    <li>Контакты</li>
                                </ol>
                            </div>
                        </li>
                    </ul>
                </div>
            </div>

            <div class="columns__col--4 columns__col-laptop--5 columns__col-tab--12">
                <div class="prod-detail-card">
                    <div class="prod-detail-card__header">
                        <div class="prod-detail-card__price-wrap">
                            <?php if ($priceCurrent): ?>
                                <div class="prod-detail-card__current-price"><?= $priceCurrent ?></div>
                            <?php endif; ?>
                            <?php if ($priceOld): ?>
                                <div class="prod-detail-card__old-price"><?= $priceOld ?></div>
                            <?php endif; ?>
                        </div>
                        <div class="prod-detail-cms tab-hidden">
                            <div class="prod-detail-cms__text"><?= $cmsName ?></div>
                            <?php if ($cmsLogo): ?>
                                <picture class="prod-detail-cms__pic">
                                    <img src="<?= $cmsLogo ?>" alt="<?= $cmsName ?>">
                                </picture>
                            <?php endif; ?>
                        </div>
                    </div>
                    <div class="prod-detail-card__serv" data-show-wrap>
                        <div class="prod-detail-card__serv-header">
                            <p>Добавить доп. услуги:</p>
                            <div class="tooltip" data-tooltip="Какое-то сообщение с пояснением чё каво">
                                <svg><use xlink:href="<?= $sprite ?>#icon-qmark"></use></svg>
                            </div>
                        </div>
                        <div class="prod-detail-card__serv-body" data-show-block>
                            <form action="#">
                                <div class="prod-detail-card__form-item">
                                    <label><input type="checkbox" name="" checked><span>Установка шаблона</span></label>
                                    <p class="prod-detail-card__form-price">0 ₽</p>
                                </div>
                                <div class="prod-detail-card__form-item">
                                    <label><input type="checkbox" name="" checked><span>Установка шаблона на CMS</span></label>
                                    <p class="prod-detail-card__form-price">5.000 ₽</p>
                                </div>
                                <div class="prod-detail-card__form-item">
                                    <label><input type="checkbox" name=""><span>Наполнение контентом</span></label>
                                    <p class="prod-detail-card__form-price">10.000 ₽</p>
                                </div>
                                <div class="prod-detail-card__form-item">
                                    <label><input type="checkbox" name=""><span>Регистрация домена ru</span></label>
                                    <p class="prod-detail-card__form-price">1.000 ₽</p>
                                </div>
                            </form>
                        </div>
                        <button class="link prod-detail-card__show-all" type="button" data-show-trigger="Все услуги">
                            <span>Все услуги</span>
                            <svg><use xlink:href="<?= $sprite ?>#icon-pagination"></use></svg>
                        </button>
                    </div>
                    <div class="prod-detail-card__bottom">
                        <div class="prod-detail-card__bottom-text mb-30">Конечная цена зависит от выбранных опций</div>
                        <div class="prod-detail-card__btn-wrap">
                            <a class="button button--fill button--hover-scale prod-detail-card__btn-wrap-item" href="<?= $item["DETAIL_PAGE_URL"] ?>">
                                <span>Демо</span>
                                <svg><use xlink:href="<?= $sprite ?>#icon-four-arrows"></use></svg>
                            </a>
                            <button class="button button--fill-second button--hover-transl prod-detail-card__btn-wrap-item" type="button" data-add-to-cart>
                                <span>В корзину</span>
                                <svg><use xlink:href="<?= $sprite ?>#icon-cart"></use></svg>
                            </button>
                        </div>
                        <div class="prod-detail-card__bottom-text mb-30">
                            Вы приобретаете неисключительную лицензию. <br>
                            <a class="link link--underline" href="#">Что это значит?</a>
                        </div>
                        <div class="prod-detail-card__result-price">
                            <span class="prod-detail-card__result-price-text">Итого:</span>
                            <span><?= $priceCurrent ?: "—" ?></span>
                        </div>
                    </div>
                </div>
            </div>

            <div class="columns__col-tab--12 tab-visible">
                <div class="tabs prod-detail-tabs" data-tabs-container>
                    <div class="tabs__controls prod-detail-tabs__controls">
                        <div class="tabs__trigger prod-detail-tabs__trigger active" data-tabs-trigger data-tabs="tab-mob-1">
                            <p>Описание</p>
                        </div>
                        <div class="tabs__trigger prod-detail-tabs__trigger" data-tabs-trigger data-tabs="tab-mob-2">
                            <p>Список страниц</p>
                        </div>
                    </div>
                    <ul class="tabs__list">
                        <li class="tabs__item active" id="tab-mob-1" data-tabs-list>
                            <div class="prod-detail-tabs__inner">
                                <?= $item["DETAIL_TEXT"] ?: $item["PREVIEW_TEXT"] ?>
                            </div>
                        </li>
                        <li class="tabs__item" id="tab-mob-2" data-tabs-list>
                            <div class="prod-detail-tabs__inner">
                                <ol class="list list--numbered">
                                    <li>Главная</li>
                                    <li>Каталог</li>
                                    <li>Детальная страница товара</li>
                                    <li>О нас</li>
                                    <li>Контакты</li>
                                </ol>
                            </div>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    </div>
</section>

<?php
// Отзывы и FAQ можно позже заменить на компоненты; пока статический блок-плейсхолдер
?>
<section class="section mb-115 mbm-20">
    <div class="container">
        <div class="columns">
            <div class="columns__col--8 columns__col-laptop--12">
                <div class="section__header section__header-justify section__header-mob-column mb-50">
                    <h2 class="title title--small">Отзывы покупателей</h2>
                    <a class="button button--outline" href="#">Оставить отзыв</a>
                </div>
                <div class="reviews mb-30">
                    <article class="card-review">
                        <picture class="card-review__picture">
                            <img src="/assets/fastonline_static-main/docs/assets/images/img-2.jpg" alt="">
                        </picture>
                        <div class="card-review__content">
                            <div class="card-review__text-bold">Валерия</div>
                            <div class="card-review__text">Быстрое, удобное в управлении, адаптивное. Спасибо техподдержке за оперативность.</div>
                        </div>
                    </article>
                </div>
            </div>
        </div>
    </div>
</section>

<section class="section section--color pt-120 pb-120 ptm-30 pbm-30">
    <div class="container">
        <div class="section__header section__header--centered mb-60">
            <h2 class="title mb-20">Вопрос-ответ</h2>
            <div class="title__subtitle">Здесь вы найдете самые популярные вопросы, которые могут возникнуть у пользователей нашего проекта</div>
        </div>
        <div class="collapse answer" data-collapse data-duration="700">
            <div class="collapse__wrapper answer__wrapper">
                <div class="collapse__item" data-collapse-item>
                    <div class="collapse__trigger answer__trigger active" data-collapse-trigger>
                        <p>Могу ли я отменить свою подписку в любое время?</p>
                        <span class="answer__button active" data-collapse-icon></span>
                    </div>
                    <div class="collapse__content collapse-show" data-collapse-content>
                        <div class="collapse__inner answer__inner">
                            <p>Конечно. Ваша платная подписка может быть отменена в любое время, перейдя на тарифный план Lite.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>















