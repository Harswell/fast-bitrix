<?php
if (!defined("B_PROLOG_INCLUDED") || B_PROLOG_INCLUDED !== true) {
    die();
}
?>
    </main>
    <footer class="footer">
        <div class="container">
            <div class="footer__top">
                <a class="logo footer__logo" href="<?= SITE_DIR ?>">
                    <?php $APPLICATION->IncludeComponent(
                        "bitrix:main.include",
                        "",
                        [
                            "AREA_FILE_SHOW" => "file",
                            "PATH" => SITE_DIR . "include/logo_footer.php",
                        ],
                        false,
                        ["HIDE_ICONS" => "Y"]
                    ); ?>
                </a>
                <nav class="nav footer__nav">
                    <?php $APPLICATION->IncludeComponent(
                        "bitrix:menu",
                        "fast_bottom",
                        [
                            "ROOT_MENU_TYPE" => "bottom",
                            "MAX_LEVEL" => "1",
                            "MENU_CACHE_TYPE" => "A",
                            "MENU_CACHE_TIME" => "36000000",
                            "MENU_CACHE_USE_GROUPS" => "Y",
                            "CACHE_SELECTED_ITEMS" => "N",
                        ],
                        false
                    ); ?>
                </nav>
                <a class="button button--fill footer__top-button" href="/personal/" target="_blank">
                    <?= GetMessage("FAST_FOOTER_LK") ?: "Войти в личный кабинет"; ?>
                </a>
            </div>
            <div class="footer__bottom">
                <div class="footer__bottom-block">
                    <div class="footer__copyright mob-hidden">
                        &copy; Fast.online <?= date('Y') ?>
                    </div>
                    <div class="footer__pay-block">
                        <a class="footer__pay-block-link" href="#">
                            <svg><use xlink:href="<?= SITE_TEMPLATE_PATH ?>/assets/sprite/sprite.svg#icon-mir"></use></svg>
                        </a>
                        <a class="footer__pay-block-link" href="#">
                            <svg><use xlink:href="<?= SITE_TEMPLATE_PATH ?>/assets/sprite/sprite.svg#icon-visa"></use></svg>
                        </a>
                        <a class="footer__pay-block-link" href="#">
                            <svg><use xlink:href="<?= SITE_TEMPLATE_PATH ?>/assets/sprite/sprite.svg#icon-mastercard"></use></svg>
                        </a>
                    </div>
                </div>
                <div class="footer__bottom-block">
                    <div class="footer__contacts">
                        <div class="footer__contacts-item">
                            <a class="footer__contacts-text-bold" href="tel:<?php $APPLICATION->IncludeComponent(
                                "bitrix:main.include",
                                "",
                                ["AREA_FILE_SHOW" => "file", "PATH" => SITE_DIR . "include/telephone_plain.php"],
                                false,
                                ["HIDE_ICONS" => "Y"]
                            ); ?>">
                                <?php $APPLICATION->IncludeComponent(
                                    "bitrix:main.include",
                                    "",
                                    ["AREA_FILE_SHOW" => "file", "PATH" => SITE_DIR . "include/telephone.php"],
                                    false,
                                    ["HIDE_ICONS" => "Y"]
                                ); ?>
                            </a>
                            <a class="footer__contacts-text footer__contacts-text--accent" data-fancybox href="#modalCallback">
                                <?php $APPLICATION->IncludeComponent(
                                    "bitrix:main.include",
                                    "",
                                    ["AREA_FILE_SHOW" => "file", "PATH" => SITE_DIR . "include/cta_callback.php"],
                                    false,
                                    ["HIDE_ICONS" => "Y"]
                                ); ?>
                            </a>
                        </div>
                        <a class="footer__contacts-item" href="mailto:<?php $APPLICATION->IncludeComponent(
                            "bitrix:main.include",
                            "",
                            ["AREA_FILE_SHOW" => "file", "PATH" => SITE_DIR . "include/email_plain.php"],
                            false,
                            ["HIDE_ICONS" => "Y"]
                        ); ?>">
                            <p class="footer__contacts-text-bold">
                                <?php $APPLICATION->IncludeComponent(
                                    "bitrix:main.include",
                                    "",
                                    ["AREA_FILE_SHOW" => "file", "PATH" => SITE_DIR . "include/email.php"],
                                    false,
                                    ["HIDE_ICONS" => "Y"]
                                ); ?>
                            </p>
                            <p class="footer__contacts-text"><?= GetMessage("FAST_FOOTER_EMAIL_TEXT") ?: "по общим вопросам"; ?></p>
                        </a>
                    </div>
                </div>
            </div>
            <div class="footer__info">
                <a class="footer__info-link" href="<?php $APPLICATION->IncludeComponent(
                    "bitrix:main.include",
                    "",
                    ["AREA_FILE_SHOW" => "file", "PATH" => SITE_DIR . "include/policy_link.php"],
                    false,
                    ["HIDE_ICONS" => "Y"]
                ); ?>">
                    <?= GetMessage("FAST_FOOTER_POLICY") ?: "Политика конфиденциальности"; ?>
                </a>
                <a class="footer__info-link" href="<?php $APPLICATION->IncludeComponent(
                    "bitrix:main.include",
                    "",
                    ["AREA_FILE_SHOW" => "file", "PATH" => SITE_DIR . "include/offer_link.php"],
                    false,
                    ["HIDE_ICONS" => "Y"]
                ); ?>">
                    <?= GetMessage("FAST_FOOTER_OFFER") ?: "Договор оферты"; ?>
                </a>
                <a class="footer__info-link" href="<?php $APPLICATION->IncludeComponent(
                    "bitrix:main.include",
                    "",
                    ["AREA_FILE_SHOW" => "file", "PATH" => SITE_DIR . "include/agreement_link.php"],
                    false,
                    ["HIDE_ICONS" => "Y"]
                ); ?>">
                    <?= GetMessage("FAST_FOOTER_AGREEMENT") ?: "Пользовательское соглашение"; ?>
                </a>
            </div>
        </div>
        <button class="back-to-top" type="button" data-top>
            <svg class="back-to-top__icon">
                <use xlink:href="<?= SITE_TEMPLATE_PATH ?>/assets/sprite/sprite.svg#icon-arrow-extra-min"></use>
            </svg>
            <span class="back-to-top__text"><?= GetMessage("FAST_FOOTER_UP") ?: "Наверх"; ?></span>
        </button>
    </footer>

    <?php
    // Cookie Banner
    $APPLICATION->IncludeComponent(
        "bitrix:main.include",
        "",
        [
            "AREA_FILE_SHOW" => "file",
            "PATH" => SITE_DIR . "local/templates/fastonline/components/bitrix/main.include/cookie_banner/template.php",
            "EDIT_TEMPLATE" => ""
        ],
        false,
        ["HIDE_ICONS" => "Y"]
    );
    ?>

    <div hidden="hidden">
        <div class="modal" id="modalCallback">
            <?php $APPLICATION->IncludeComponent(
                "bitrix:main.feedback",
                "fast_modal",
                [
                    "EMAIL_TO" => "info@example.ru",
                    "OK_TEXT" => "Спасибо, ваше сообщение принято.",
                    "REQUIRED_FIELDS" => ["NAME", "EMAIL"],
                    "USE_CAPTCHA" => "Y",
                ],
                false
            ); ?>
        </div>
        <div class="modal" id="modalRewiew">
            <?php $APPLICATION->IncludeComponent(
                "bitrix:main.feedback",
                "fast_modal_review",
                [
                    "EMAIL_TO" => "info@example.ru",
                    "OK_TEXT" => "Спасибо, ваше сообщение принято.",
                    "REQUIRED_FIELDS" => ["NAME", "EMAIL"],
                    "USE_CAPTCHA" => "Y",
                ],
                false
            ); ?>
        </div>
    </div>
</div><!-- end main-container -->
</body>
</html>

