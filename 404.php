<?php
include_once($_SERVER['DOCUMENT_ROOT'].'/bitrix/modules/main/include/urlrewrite.php');

CHTTP::SetStatus("404 Not Found");
@define("ERROR_404","Y");
const HIDE_SIDEBAR = true;

require($_SERVER["DOCUMENT_ROOT"]."/bitrix/header.php");

/** @global CMain $APPLICATION */

$APPLICATION->SetTitle("Страница не найдена");
$APPLICATION->SetPageProperty("description", "Запрашиваемая страница не найдена");
?>
<style>
.error-404 {
    position: relative;
    min-height: calc(100vh - 200px);
    display: flex;
    align-items: center;
    padding: 120px 0;
    overflow: hidden;
}
.error-404__container {
    display: flex;
    align-items: center;
    gap: 100px;
    position: relative;
    width: 100%;
    min-height: 600px;
}
.error-404__content {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 50px;
    max-width: 451px;
    z-index: 2;
    flex-shrink: 0;
}
.error-404__text-block {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 18px;
    width: 100%;
}
.error-404__title {
    font-family: 'Mustica Pro', sans-serif;
    font-style: normal;
    font-weight: 600;
    font-size: 80px;
    line-height: 120%;
    text-transform: uppercase;
    color: #8A53FF;
    margin: 0;
    width: 100%;
}
.error-404__subtitle {
    font-family: 'Mustica Pro', sans-serif;
    font-style: normal;
    font-weight: 600;
    font-size: 24px;
    line-height: 120%;
    color: #1B0029;
    margin: 0;
    width: 100%;
}
.error-404__button {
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
.error-404__button:hover {
    background: #6832DB;
}
.error-404__illustration {
    position: absolute;
    right: 0;
    top: 50%;
    transform: translateY(-50%);
    width: 809.71px;
    height: 808.46px;
    max-width: 50%;
    z-index: 1;
    pointer-events: none;
    flex-shrink: 0;
}
.error-404__illustration img {
    width: 100%;
    height: auto;
    object-fit: contain;
}
.error-404__bg-text {
    position: absolute;
    left: 53.17%;
    right: 20.44%;
    top: 14.87%;
    bottom: 63.48%;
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
@media only screen and (max-width: 1439.9px) {
    .error-404__container {
        gap: 60px;
    }
    .error-404__title {
        font-size: 60px;
    }
    .error-404__illustration {
        width: 600px;
        height: 600px;
    }
    .error-404__bg-text {
        font-size: 60px;
    }
}
@media only screen and (max-width: 1023.9px) {
    .error-404 {
        padding: 80px 0;
    }
    .error-404__container {
        flex-direction: column;
        align-items: flex-start;
        gap: 40px;
    }
    .error-404__content {
        max-width: 100%;
    }
    .error-404__illustration {
        position: relative;
        transform: none;
        top: auto;
        right: auto;
        width: 100%;
        max-width: 500px;
        margin: 0 auto;
        height: auto;
    }
    .error-404__title {
        font-size: 50px;
    }
    .error-404__subtitle {
        font-size: 20px;
    }
    .error-404__bg-text {
        display: none;
    }
}
@media only screen and (max-width: 767.9px) {
    .error-404 {
        padding: 60px 0;
    }
    .error-404__content {
        gap: 30px;
    }
    .error-404__text-block {
        gap: 15px;
    }
    .error-404__title {
        font-size: 40px;
    }
    .error-404__subtitle {
        font-size: 18px;
    }
    .error-404__button {
        width: 100%;
        max-width: 259px;
    }
    .error-404__illustration {
        width: 100%;
        max-width: 400px;
    }
}
</style>
<section class="section error-404">
    <div class="container">
        <div class="error-404__container">
            <div class="error-404__content">
                <div class="error-404__text-block">
                    <h1 class="error-404__title">Пейдж Нот Фаунд</h1>
                    <p class="error-404__subtitle">Упс! Что-то пошло не так, этой страницы не существует</p>
                </div>
                <a href="<?= SITE_DIR ?>" class="error-404__button">Подробнее</a>
            </div>
            <div class="error-404__illustration">
                <img src="/assets/images/404-hamster.svg" alt="404 иллюстрация">
            </div>
            <div class="error-404__bg-text">ошибка</div>
        </div>
    </div>
</section>
<?php
require($_SERVER["DOCUMENT_ROOT"]."/bitrix/footer.php");
?>
