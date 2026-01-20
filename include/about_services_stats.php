<section class="section mb-150 mbm-20">
    <div class="container">
        <div class="columns">
            <div class="columns__col--5 columns__col-tab--6 columns__col-mob--12 mbm-60">
                <h3 class="title title--small title--mobile mb-70 mbm-35">
                    Наши услуги охватывают не только предоставление готовых решений для интернет-магазинов и
                    веб-сайтов
                </h3>
                <div class="stats">
                    <div class="stats__item">
                        <p class="stats__title">2.3м</p>
                        <p class="stats__description">Скачиваний</p>
                    </div>
                    <div class="stats__item">
                        <p class="stats__title">4.9</p>
                        <p class="stats__description">Рейтинг</p>
                    </div>
                </div>
            </div>
            <div class="columns__col--1 tab-hidden"></div>
            <div class="columns__col--6 columns__col-tab--6 columns__col-mob--12">
                <?php
                // Услуги из инфоблока
                global $APPLICATION;
                $APPLICATION->IncludeComponent(
                    "bitrix:news.list",
                    "fast_about_services",
                    [
                        "IBLOCK_ID" => ID_SERVICES,
                        "IBLOCK_TYPE" => "fast_content",
                        "NEWS_COUNT" => "2",
                        "SORT_BY1" => "SORT",
                        "SORT_ORDER1" => "ASC",
                        "FIELD_CODE" => ["NAME", "PREVIEW_TEXT", "PREVIEW_PICTURE"],
                        "CHECK_DATES" => "Y",
                        "CACHE_TYPE" => "A",
                        "CACHE_TIME" => "36000000",
                        "SET_TITLE" => "N",
                    ],
                    false
                ); ?>
            </div>
        </div>
    </div>
</section>
