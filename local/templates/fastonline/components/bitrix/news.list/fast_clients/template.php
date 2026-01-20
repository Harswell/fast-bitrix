<?php if (!defined("B_PROLOG_INCLUDED") || B_PROLOG_INCLUDED !== true) die(); ?>
<?php if (!empty($arResult["ITEMS"])): ?>
<section class="section triggered mb-120 mbm-30">
    <div class="container">
        <div class="section__header section__header--centered mb-55 mbm-15">
            <h2 class="title">
                <?= GetMessage("FAST_CLIENTS_TITLE") ?: 'Эти клиенты уже <br class="mob-hidden"> пользуются <span class="uppercase">fast.<strong class="title--accent">online</strong></span>'; ?>
            </h2>
        </div>
        <div class="slider" data-slider data-slider-slides="4" data-slider-slides-tab="3" data-slider-desktop>
            <div class="swiper">
                <div class="swiper-wrapper slider__mob-grid">
                    <?php foreach ($arResult["ITEMS"] as $item):
                        $props = $item["PROPERTIES"];
                        $link = $props["LINK"]["VALUE"] ?: "#";
                        if (empty($item["PREVIEW_PICTURE"]["SRC"])) { continue; }
                        ?>
                        <div class="swiper-slide">
                            <a class="card-client" href="<?= $link ?>" target="_blank">
                                <picture class="card-client__pic">
                                    <img src="<?= $item["PREVIEW_PICTURE"]["SRC"] ?>" alt="<?= $item["NAME"] ?>">
                                </picture>
                            </a>
                        </div>
                    <?php endforeach; ?>
                </div>
            </div>
        </div>
    </div>
</section>
<?php endif; ?>

