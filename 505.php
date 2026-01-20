<?php
include_once($_SERVER['DOCUMENT_ROOT'].'/bitrix/modules/main/include/urlrewrite.php');

CHTTP::SetStatus("505 HTTP Version Not Supported");
@define("ERROR_505","Y");
const HIDE_SIDEBAR = true;

require($_SERVER["DOCUMENT_ROOT"]."/bitrix/header.php");

/** @global CMain $APPLICATION */

$APPLICATION->SetTitle("Ошибка сервера");
$APPLICATION->SetPageProperty("description", "Внутренняя ошибка сервера");
?>
<style>
.error-505 {
    position: relative;
    min-height: calc(100vh - 200px);
    display: flex;
    align-items: center;
    padding: 120px 0;
    overflow: hidden;
    background: #F4F4F9;
}
.error-505__container {
    display: flex;
    align-items: center;
    gap: 100px;
    position: relative;
    width: 100%;
    min-height: 600px;
}
.error-505__content {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 50px;
    max-width: 451px;
    z-index: 2;
    flex-shrink: 0;
}
.error-505__text-block {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 18px;
    width: 100%;
}
.error-505__title {
    font-family: 'Mustica Pro', sans-serif;
    font-style: normal;
    font-weight: 600;
    font-size: 80px;
    line-height: 120%;
    text-transform: uppercase;
    color: #1B0029;
    margin: 0;
    width: 100%;
}
.error-505__subtitle {
    font-family: 'Mustica Pro', sans-serif;
    font-style: normal;
    font-weight: 600;
    font-size: 24px;
    line-height: 120%;
    color: #1B0029;
    margin: 0;
    width: 100%;
    text-align: center;
}
.error-505__button {
    display: flex;
    flex-direction: row;
    justify-content: center;
    align-items: center;
    padding: 18px 35px;
    gap: 10px;
    width: 259px;
    height: 60px;
    background: #8A53FF;
    border-radius: 15px;
    text-decoration: none;
    font-family: 'Manrope', sans-serif;
    font-style: normal;
    font-weight: 600;
    font-size: 18px;
    line-height: 120%;
    letter-spacing: -0.03em;
    color: #FFFFFF;
    transition: background-color 0.3s ease;
    border: none;
    cursor: pointer;
}
.error-505__button:hover {
    background: #6832DB;
}
.error-505__illustration {
    position: absolute;
    right: 0;
    top: 50%;
    transform: translateY(-50%);
    width: 1056px;
    height: 681.82px;
    max-width: 50%;
    z-index: 1;
    pointer-events: none;
    flex-shrink: 0;
}
.error-505__illustration img {
    width: 100%;
    height: auto;
    object-fit: contain;
}
.error-505__bg-text {
    position: absolute;
    left: 29.53%;
    right: 44.08%;
    top: 15.28%;
    bottom: 56.89%;
    font-family: 'Mustica Pro', sans-serif;
    font-weight: 600;
    font-size: 80px;
    color: #8A53FF;
    text-transform: uppercase;
    opacity: 0.1;
    pointer-events: none;
    z-index: 0;
    display: flex;
    align-items: center;
    justify-content: center;
}
.error-505__message {
    position: absolute;
    left: 50%;
    transform: translateX(-50%);
    bottom: 100px;
    width: 683px;
    max-width: 90%;
    font-family: 'Mustica Pro', sans-serif;
    font-style: normal;
    font-weight: 600;
    font-size: 24px;
    line-height: 120%;
    text-align: center;
    color: #1B0029;
    z-index: 2;
}
@media only screen and (max-width: 1439.9px) {
    .error-505__container {
        gap: 60px;
    }
    .error-505__title {
        font-size: 60px;
    }
    .error-505__illustration {
        width: 800px;
        height: 516px;
    }
    .error-505__bg-text {
        font-size: 60px;
    }
}
@media only screen and (max-width: 1023.9px) {
    .error-505 {
        padding: 80px 0;
    }
    .error-505__container {
        flex-direction: column;
        align-items: flex-start;
        gap: 40px;
    }
    .error-505__content {
        max-width: 100%;
    }
    .error-505__illustration {
        position: relative;
        transform: none;
        top: auto;
        right: auto;
        width: 100%;
        max-width: 500px;
        margin: 0 auto;
        height: auto;
    }
    .error-505__title {
        font-size: 50px;
    }
    .error-505__subtitle {
        font-size: 20px;
    }
    .error-505__bg-text {
        display: none;
    }
    .error-505__message {
        position: relative;
        transform: none;
        left: auto;
        bottom: auto;
        margin-top: 40px;
    }
}
@media only screen and (max-width: 767.9px) {
    .error-505 {
        padding: 60px 0;
    }
    .error-505__content {
        gap: 30px;
    }
    .error-505__text-block {
        gap: 15px;
    }
    .error-505__title {
        font-size: 40px;
    }
    .error-505__subtitle {
        font-size: 18px;
    }
    .error-505__button {
        width: 100%;
        max-width: 259px;
    }
    .error-505__illustration {
        width: 100%;
        max-width: 400px;
    }
    .error-505__message {
        font-size: 18px;
    }
}
</style>
<section class="section error-505">
    <div class="container">
        <div class="error-505__container">
            <div class="error-505__content">
                <div class="error-505__text-block">
                    <h1 class="error-505__title">505</h1>
                </div>
                <a href="<?= SITE_DIR ?>" class="error-505__button">Подробнее</a>
            </div>
            <div class="error-505__illustration">
                <img src="/assets/images/505-cat.svg" alt="505 иллюстрация">
            </div>
            <div class="error-505__bg-text">ошибка</div>
        </div>
        <div class="error-505__message">Наш котик проверяет сервер, пожалуйста, не беспокойтесь</div>
    </div>
</section>
<?php
require($_SERVER["DOCUMENT_ROOT"]."/bitrix/footer.php");
?>








