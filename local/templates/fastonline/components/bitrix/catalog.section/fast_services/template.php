<?php if (!defined("B_PROLOG_INCLUDED") || B_PROLOG_INCLUDED !== true) die(); ?>
<?php if (!empty($arResult["ITEMS"])): ?>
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
                    $props = $item["PROPERTIES"] ?? [];
                    $previewText = $item["PREVIEW_TEXT"] ?? $item["~PREVIEW_TEXT"] ?? "";
                    $previewPicture = "";
                    if (!empty($item["PREVIEW_PICTURE"])) {
                        if (is_array($item["PREVIEW_PICTURE"])) {
                            $previewPicture = $item["PREVIEW_PICTURE"]["SRC"] ?? "";
                        } else {
                            $previewPicture = CFile::GetPath($item["PREVIEW_PICTURE"]);
                        }
                    }
                    
                    // Получаем базовую цену (тип "Розничная цена")
                    $price = "";
                    if (!empty($item["PRICES"]["BASE"])) {
                        $priceRow = $item["PRICES"]["BASE"];
                        // Используем цену со скидкой, если есть, иначе обычную цену
                        $price = !empty($priceRow["PRINT_DISCOUNT_VALUE"]) 
                            ? $priceRow["PRINT_DISCOUNT_VALUE"] 
                            : ($priceRow["PRINT_VALUE"] ?? "");
                    } elseif (!empty($item["ITEM_PRICES"])) {
                        // Fallback: если нет BASE, берем первую цену
                        $priceRow = $item["ITEM_PRICES"][0];
                        $price = $priceRow["PRINT_PRICE"] ?? $priceRow["PRINT_DISCOUNT_VALUE"] ?? "";
                    } elseif (!empty($item["MIN_PRICE"])) {
                        $priceRow = $item["MIN_PRICE"];
                        $price = $priceRow["PRINT_PRICE"] ?? $priceRow["PRINT_DISCOUNT_VALUE"] ?? "";
                    }
                ?>
                    <div class="columns__col--4 columns__col-laptop--6 columns__col-mob--12">
                        <div class="card card-srv">
                            <div class="card-srv__top">
                                <div class="card__text-bold"><?= htmlspecialchars($item["NAME"]) ?></div>
                                <div class="editor card-srv__text">
                                    <p><?= $previewText ?></p>
                                </div>
                            </div>
                            <div class="card-srv__bottom">
                                <?php if (!empty($price)): ?>
                                    <div class="card__text-bold"><?= $price ?></div>
                                <?php endif; ?>
                                <a class="button button--light card-srv__button" href="<?= htmlspecialchars($item["DETAIL_PAGE_URL"] ?? "#") ?>">
                                    <?= GetMessage("FAST_SERVICES_DETAIL") ?: "Подробнее" ?>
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



