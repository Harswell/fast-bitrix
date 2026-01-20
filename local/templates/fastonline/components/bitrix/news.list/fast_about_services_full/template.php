<?php if (!defined("B_PROLOG_INCLUDED") || B_PROLOG_INCLUDED !== true) die(); ?>
<section class="section mb-150 mbm-20">
    <div class="container">
        <div class="columns">
            <div class="columns__col--5 columns__col-tab--6 columns__col-mob--12 mbm-60">
                <?php
                // Заголовок и статистика из параметров компонента
                $title = !empty($arParams["SECTION_TITLE"]) ? $arParams["SECTION_TITLE"] : "Наши услуги охватывают не только предоставление готовых решений для интернет-магазинов и веб-сайтов";
                
                // Статистика из параметров или по умолчанию
                $stats = [];
                if (!empty($arParams["STATS"]) && is_array($arParams["STATS"])) {
                    $stats = $arParams["STATS"];
                } elseif (!empty($arParams["STATS_TITLE_1"])) {
                    // Если параметры переданы отдельно
                    $stats = [
                        ["title" => $arParams["STATS_TITLE_1"], "description" => $arParams["STATS_DESC_1"] ?? "Скачиваний"],
                        ["title" => $arParams["STATS_TITLE_2"] ?? "4.9", "description" => $arParams["STATS_DESC_2"] ?? "Рейтинг"]
                    ];
                } else {
                    // Значения по умолчанию
                    $stats = [
                        ["title" => "2.3м", "description" => "Скачиваний"],
                        ["title" => "4.9", "description" => "Рейтинг"]
                    ];
                }
                ?>
                <h3 class="title title--small title--mobile mb-70 mbm-35">
                    <?= htmlspecialchars($title) ?>
                </h3>
                <div class="stats">
                    <?php foreach ($stats as $stat): ?>
                        <div class="stats__item">
                            <p class="stats__title"><?= htmlspecialchars($stat["title"]) ?></p>
                            <p class="stats__description"><?= htmlspecialchars($stat["description"]) ?></p>
                        </div>
                    <?php endforeach; ?>
                </div>
            </div>
            <div class="columns__col--1 tab-hidden"></div>
            <div class="columns__col--6 columns__col-tab--6 columns__col-mob--12">
                <?php if (!empty($arResult["ITEMS"])): ?>
                    <?php foreach ($arResult["ITEMS"] as $item):
                        $picture = $item["PREVIEW_PICTURE"];
                        $pictureSrc = $picture ? $picture["SRC"] : "";
                        $pictureAlt = $picture ? $picture["ALT"] : $item["NAME"];
                    ?>
                        <div class="info">
                            <?php if ($pictureSrc): ?>
                                <picture class="info__picture">
                                    <img src="<?= $pictureSrc ?>" alt="<?= htmlspecialchars($pictureAlt) ?>">
                                </picture>
                            <?php endif; ?>
                            <div class="info__detail">
                                <h3 class="info__title"><?= htmlspecialchars($item["NAME"]) ?></h3>
                                <?php if ($item["PREVIEW_TEXT"]): ?>
                                    <p class="info__text"><?= $item["PREVIEW_TEXT"] ?></p>
                                <?php endif; ?>
                            </div>
                        </div>
                    <?php endforeach; ?>
                <?php endif; ?>
            </div>
        </div>
    </div>
</section>
