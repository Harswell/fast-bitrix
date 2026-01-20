<?php
if (!defined("B_PROLOG_INCLUDED") || B_PROLOG_INCLUDED !== true) {
    die();
}
?>
<?php
$sprite = "/assets/fastonline_static-main/docs/assets/sprite.svg";
$cookieConsent = $_COOKIE['cookie_consent'] ?? null;
?>
<?php if (!$cookieConsent): ?>
<div class="cookie-banner" id="cookieBanner">
    <div class="cookie-banner__container">
        <div class="cookie-banner__content">
            <div class="cookie-banner__icon">
                <svg class="cookie-banner__icon-svg" width="118" height="117" viewBox="0 0 118 117" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M59 0C26.4 0 0 26.4 0 59C0 91.6 26.4 118 59 118C91.6 118 118 91.6 118 59C118 26.4 91.6 0 59 0ZM59 107C33.1 107 11 84.9 11 59C11 33.1 33.1 11 59 11C84.9 11 107 33.1 107 59C107 84.9 84.9 107 59 107Z" fill="currentColor"/>
                    <circle cx="35" cy="45" r="5" fill="currentColor"/>
                    <circle cx="83" cy="45" r="5" fill="currentColor"/>
                    <circle cx="45" cy="70" r="4" fill="currentColor"/>
                    <circle cx="73" cy="70" r="4" fill="currentColor"/>
                    <path d="M30 85C30 85 35 90 40 88C45 86 50 82 55 80" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
                </svg>
            </div>
            <div class="cookie-banner__text">
                <p class="cookie-banner__message">
                    Fast.online обрабатывает файлы cookie. Они помогают нам делать этот сайт удобнее для пользователей. Продолжая работу с сайтом, вы соглашаетесь с обработкой файлов cookie вашего браузера.
                </p>
            </div>
            <button class="cookie-banner__close" type="button" aria-label="Закрыть" id="cookieBannerClose">
                <svg class="cookie-banner__close-icon">
                    <use xlink:href="<?= $sprite ?>#icon-close"></use>
                </svg>
            </button>
        </div>
    </div>
</div>
<?php endif; ?>

