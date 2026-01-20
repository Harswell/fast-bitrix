<?php
require($_SERVER["DOCUMENT_ROOT"]."/bitrix/header.php");
$APPLICATION->SetTitle("Контакты");
$APPLICATION->SetPageProperty("description", "Контактная информация и форма обратной связи");
?>
<style>
.contacts-page {
    padding: 0;
}
.contacts-page__breadcrumbs {
    padding: 30px 0;
}
.contacts-page__breadcrumbs .breadcrumbs {
    gap: 10px;
}
.contacts-page__breadcrumbs .breadcrumbs__link:after {
    display: none;
}
.contacts-page__breadcrumbs .breadcrumbs__separator {
    width: 3px;
    height: 6px;
    border: 1px solid #9690A4;
    display: block;
    flex-shrink: 0;
}
.contacts-page__header {
    padding: 30px 0;
}
.contacts-page__title {
    font-family: 'Mustica Pro', sans-serif;
    font-style: normal;
    font-weight: 600;
    font-size: 60px;
    line-height: 120%;
    letter-spacing: -0.03em;
    color: #222222;
    margin: 0;
}
.contacts-page__content {
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    gap: 30px;
    padding: 60px 0;
    position: relative;
}
.contacts-page__left {
    display: flex;
    flex-direction: column;
    gap: 60px;
    width: 442px;
    flex-shrink: 0;
    position: relative;
    z-index: 1;
}
.contacts-page__panther {
    position: absolute;
    left: -140px;
    top: 371.58px;
    width: 782px;
    height: 698.22px;
    z-index: 0;
    pointer-events: none;
}
.contacts-page__panther img {
    width: 100%;
    height: auto;
    object-fit: contain;
}
.contacts-page__email-block {
    display: flex;
    flex-direction: column;
    gap: 3px;
}
.contacts-page__email {
    font-family: 'Mustica Pro', sans-serif;
    font-style: normal;
    font-weight: 600;
    font-size: 36px;
    line-height: 120%;
    color: #222222;
    text-decoration: none;
}
.contacts-page__email-label {
    font-family: 'Manrope', sans-serif;
    font-style: normal;
    font-weight: 400;
    font-size: 20px;
    line-height: 140%;
    color: #A2A2BF;
}
.contacts-page__schedule {
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    padding: 50px;
    gap: 40px;
    width: 450px;
    background: #FFFFFF;
    border: 1px solid #8A53FF;
    border-radius: 30px;
}
.contacts-page__schedule-title {
    font-family: 'Mustica Pro', sans-serif;
    font-style: normal;
    font-weight: 600;
    font-size: 24px;
    line-height: 120%;
    color: #222222;
    margin: 0;
}
.contacts-page__schedule-text {
    font-family: 'Manrope', sans-serif;
    font-style: normal;
    font-weight: 400;
    font-size: 16px;
    line-height: 140%;
    color: #222222;
    margin: 0;
}
.contacts-page__social {
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    gap: 16px;
}
.contacts-page__social-item {
    width: 34px;
    height: 34px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    text-decoration: none;
    transition: opacity 0.3s ease;
}
.contacts-page__social-item:hover {
    opacity: 0.8;
}
.contacts-page__social-item--telegram {
    background: #864CB2;
}
.contacts-page__social-item--whatsapp {
    background: #3ADC49;
}
.contacts-page__social-item--viber {
    background: #2AA1DD;
}
.contacts-page__social-item--vk {
    background: #0077FF;
}
.contacts-page__social-icon {
    width: 15px;
    height: 15px;
    fill: #FFFFFF;
}
.contacts-page__right {
    flex: 1;
    position: relative;
}
.contacts-page__form-wrapper {
    background: #F4F4F9;
    border-radius: 50px;
    padding: 100px;
    position: relative;
    overflow: hidden;
}
.contacts-page__form-wrapper::before {
    content: "";
    position: absolute;
    width: 914.55px;
    height: 1208.78px;
    right: -200px;
    top: 50%;
    transform: translateY(-50%) rotate(91.13deg);
    border: 150px solid #EEEEF9;
    pointer-events: none;
}
.contacts-page__form-header {
    display: flex;
    flex-direction: column;
    gap: 204px;
    margin-bottom: 40px;
}
.contacts-page__form-title {
    font-family: 'Mustica Pro', sans-serif;
    font-style: normal;
    font-weight: 600;
    font-size: 60px;
    line-height: 120%;
    letter-spacing: -0.03em;
    color: #222222;
    margin: 0;
    max-width: 592px;
}
.contacts-page__form-agreement-text {
    font-family: 'Manrope', sans-serif;
    font-style: normal;
    font-weight: 400;
    font-size: 14px;
    line-height: 140%;
    color: #333333;
    max-width: 592px;
    margin: 0;
}
@media only screen and (max-width: 1439.9px) {
    .contacts-page__title {
        font-size: 50px;
    }
    .contacts-page__form-title {
        font-size: 50px;
    }
    .contacts-page__form-wrapper {
        padding: 80px;
    }
}
@media only screen and (max-width: 1023.9px) {
    .contacts-page__content {
        flex-direction: column;
        gap: 40px;
    }
    .contacts-page__left {
        width: 100%;
    }
    .contacts-page__panther {
        position: relative;
        left: auto;
        top: auto;
        width: 100%;
        max-width: 500px;
        height: auto;
        margin: 0 auto 40px;
    }
    .contacts-page__schedule {
        width: 100%;
    }
    .contacts-page__form-wrapper {
        padding: 60px 40px;
    }
    .contacts-page__form-header {
        gap: 40px;
    }
    .contacts-page__form-title {
        font-size: 40px;
    }
}
@media only screen and (max-width: 767.9px) {
    .contacts-page__title {
        font-size: 40px;
    }
    .contacts-page__email {
        font-size: 28px;
    }
    .contacts-page__email-label {
        font-size: 18px;
    }
    .contacts-page__panther {
        max-width: 400px;
        margin-bottom: 30px;
    }
    .contacts-page__schedule {
        padding: 30px;
    }
    .contacts-page__form-wrapper {
        padding: 40px 20px;
        border-radius: 30px;
    }
    .contacts-page__form-title {
        font-size: 32px;
    }
    .contacts-page__form-header {
        gap: 30px;
    }
}
</style>
<section class="section contacts-page">
    <div class="container">
        <div class="contacts-page__breadcrumbs">
            <?php $APPLICATION->IncludeComponent(
                "bitrix:breadcrumb",
                "fast_breadcrumb",
                [
                    "START_FROM" => "0",
                    "PATH" => "",
                    "SITE_ID" => "s1"
                ],
                false
            ); ?>
        </div>
        <div class="contacts-page__header">
            <h1 class="contacts-page__title">Контакты</h1>
        </div>
        <div class="contacts-page__content">
            <div class="contacts-page__left">
                <div class="contacts-page__panther">
                    <img src="/assets/images/contacts-panther.svg" alt="Пантера">
                </div>
                <div class="contacts-page__email-block">
                    <a href="mailto:info@fast-online.ru" class="contacts-page__email">info@fast-online.ru</a>
                    <span class="contacts-page__email-label">по общим вопросам</span>
                </div>
                <div class="contacts-page__schedule">
                    <h3 class="contacts-page__schedule-title">Режим работы</h3>
                    <p class="contacts-page__schedule-text">Понедельник - Пятница с 10:00 до 19:00 часов (МСК)</p>
                    <div class="contacts-page__social">
                        <a href="#" class="contacts-page__social-item contacts-page__social-item--telegram" title="Telegram">
                            <svg class="contacts-page__social-icon" width="15" height="17" viewBox="0 0 15 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M14.5 0.5L0.5 7L5.5 9.5L11.5 3L6.5 10L13.5 16.5L14.5 0.5Z" fill="white"/>
                            </svg>
                        </a>
                        <a href="#" class="contacts-page__social-item contacts-page__social-item--whatsapp" title="WhatsApp">
                            <svg class="contacts-page__social-icon" width="17" height="17" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M8.5 0C3.8 0 0 3.8 0 8.5C0 9.9 0.4 11.2 1 12.4L0 17L4.6 16C5.8 16.6 7.1 17 8.5 17C13.2 17 17 13.2 17 8.5C17 3.8 13.2 0 8.5 0ZM8.5 15.1C7.3 15.1 6.2 14.8 5.2 14.3L4.8 14.1L2.1 14.7L2.7 12L2.5 11.6C2 10.6 1.7 9.5 1.7 8.3C1.7 4.6 4.8 1.5 8.5 1.5C12.2 1.5 15.3 4.6 15.3 8.3C15.3 12 12.2 15.1 8.5 15.1Z" fill="white"/>
                            </svg>
                        </a>
                        <a href="#" class="contacts-page__social-item contacts-page__social-item--viber" title="Viber">
                            <svg class="contacts-page__social-icon" width="17" height="14" viewBox="0 0 17 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M13.5 0C11.8 0 10.2 0.5 8.8 1.4C7.4 0.5 5.8 0 4.1 0C1.8 0 0 1.8 0 4.1C0 5.8 0.5 7.4 1.4 8.8L0 14L5.2 12.6C6.6 13.5 8.2 14 9.9 14C12.2 14 14 12.2 14 9.9C14 7.6 12.2 5.8 9.9 5.8C8.2 5.8 6.6 6.3 5.2 7.2L4.1 6.1C4.8 4.9 6 4.1 7.3 4.1C8.6 4.1 9.8 4.9 10.5 6.1L9.4 7.2C8.6 6.7 7.7 6.4 6.8 6.4C5.1 6.4 3.7 7.8 3.7 9.5C3.7 11.2 5.1 12.6 6.8 12.6C7.7 12.6 8.6 12.3 9.4 11.8L10.5 12.9C9.8 14.1 8.6 14.9 7.3 14.9C6 14.9 4.8 14.1 4.1 12.9L5.2 11.8C4.4 12.3 3.5 12.6 2.6 12.6C0.9 12.6 -0.5 11.2 -0.5 9.5C-0.5 7.8 0.9 6.4 2.6 6.4C3.5 6.4 4.4 6.7 5.2 7.2L4.1 8.3C3.4 7.1 2.2 6.3 0.9 6.3C-0.4 6.3 -1.6 7.1 -2.3 8.3L-1.2 9.4C-0.4 8.9 0.5 8.6 1.4 8.6C3.1 8.6 4.5 10 4.5 11.7C4.5 13.4 3.1 14.8 1.4 14.8C0.5 14.8 -0.4 14.5 -1.2 14L-2.3 15.1C-1.6 16.3 -0.4 17.1 0.9 17.1C2.2 17.1 3.4 16.3 4.1 15.1L3 14C3.8 14.5 4.7 14.8 5.6 14.8C7.3 14.8 8.7 13.4 8.7 11.7C8.7 10 7.3 8.6 5.6 8.6C4.7 8.6 3.8 8.9 3 9.4L4.1 8.3C4.8 7.1 6 6.3 7.3 6.3C8.6 6.3 9.8 7.1 10.5 8.3L9.4 9.4C8.6 8.9 7.7 8.6 6.8 8.6C5.1 8.6 3.7 10 3.7 11.7C3.7 13.4 5.1 14.8 6.8 14.8C7.7 14.8 8.6 14.5 9.4 14L10.5 15.1C9.8 16.3 8.6 17.1 7.3 17.1C6 17.1 4.8 16.3 4.1 15.1L5.2 14C6 14.5 6.9 14.8 7.8 14.8C9.5 14.8 10.9 13.4 10.9 11.7C10.9 10 9.5 8.6 7.8 8.6C6.9 8.6 6 8.9 5.2 9.4L6.3 8.3C7 7.1 8.2 6.3 9.5 6.3C10.8 6.3 12 7.1 12.7 8.3L11.6 9.4C12.4 8.9 13.3 8.6 14.2 8.6C15.9 8.6 17.3 10 17.3 11.7C17.3 13.4 15.9 14.8 14.2 14.8C13.3 14.8 12.4 14.5 11.6 14L12.7 15.1C13.4 16.3 14.6 17.1 15.9 17.1C17.2 17.1 18.4 16.3 19.1 15.1L18 14C18.8 14.5 19.7 14.8 20.6 14.8C22.3 14.8 23.7 13.4 23.7 11.7C23.7 10 22.3 8.6 20.6 8.6C19.7 8.6 18.8 8.9 18 9.4L19.1 8.3C19.8 7.1 21 6.3 22.3 6.3C23.6 6.3 24.8 7.1 25.5 8.3L24.4 9.4C25.2 8.9 26.1 8.6 27 8.6C28.7 8.6 30.1 10 30.1 11.7C30.1 13.4 28.7 14.8 27 14.8C26.1 14.8 25.2 14.5 24.4 14L25.5 15.1C26.2 16.3 27.4 17.1 28.7 17.1C30 17.1 31.2 16.3 31.9 15.1L30.8 14C31.6 14.5 32.5 14.8 33.4 14.8C35.1 14.8 36.5 13.4 36.5 11.7C36.5 10 35.1 8.6 33.4 8.6Z" fill="white"/>
                            </svg>
                        </a>
                        <a href="#" class="contacts-page__social-item contacts-page__social-item--vk" title="VKontakte">
                            <svg class="contacts-page__social-icon" width="17" height="17" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M8.5 0C3.8 0 0 3.8 0 8.5C0 13.2 3.8 17 8.5 17C13.2 17 17 13.2 17 8.5C17 3.8 13.2 0 8.5 0ZM12.5 11.5C12.3 11.7 10.5 13.2 8.5 13.2C6.5 13.2 4.7 11.7 4.5 11.5L4.3 11.3L3.5 12.1L3.7 12.3C4.1 12.7 6.1 14.5 8.5 14.5C10.9 14.5 12.9 12.7 13.3 12.3L13.5 12.1L12.7 11.3L12.5 11.5ZM5.5 6.5C5.2 6.5 5 6.7 5 7C5 7.3 5.2 7.5 5.5 7.5C5.8 7.5 6 7.3 6 7C6 6.7 5.8 6.5 5.5 6.5ZM11.5 6.5C11.2 6.5 11 6.7 11 7C11 7.3 11.2 7.5 11.5 7.5C11.8 7.5 12 7.3 12 7C12 6.7 11.8 6.5 11.5 6.5Z" fill="white"/>
                            </svg>
                        </a>
                    </div>
                </div>
            </div>
            <div class="contacts-page__right">
                <div class="contacts-page__form-wrapper">
                    <div class="contacts-page__form-header">
                        <h2 class="contacts-page__form-title">Если есть вопросы свяжитесь с нами</h2>
                        <p class="contacts-page__form-agreement-text">Нажимая на кнопку "Отправить" вы автоматически соглашаюсь на обработку персональных данных в соответствии с Политикой конфиденциальности и принимаете условия Пользовательского соглашения</p>
                    </div>
                    <?php $APPLICATION->IncludeComponent(
                        "bitrix:main.feedback",
                        "fast_contacts",
                        [
                            "EMAIL_TO" => "info@fast-online.ru",
                            "EVENT_MESSAGE_ID" => [],
                            "OK_TEXT" => "Спасибо, ваше сообщение принято. Мы свяжемся с вами в ближайшее время.",
                            "REQUIRED_FIELDS" => ["NAME", "EMAIL", "MESSAGE"],
                            "USE_CAPTCHA" => "Y",
                            "AJAX_MODE" => "Y",
                            "AJAX_OPTION_JUMP" => "N",
                            "AJAX_OPTION_STYLE" => "Y",
                            "AJAX_OPTION_HISTORY" => "N"
                        ],
                        false
                    ); ?>
                </div>
            </div>
        </div>
    </div>
</section>
<?php require($_SERVER["DOCUMENT_ROOT"]."/bitrix/footer.php"); ?>









