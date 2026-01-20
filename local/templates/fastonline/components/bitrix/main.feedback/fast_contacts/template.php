<?php if (!defined("B_PROLOG_INCLUDED") || B_PROLOG_INCLUDED !== true) die(); ?>
<style>
.contacts-form {
    display: flex;
    flex-direction: column;
    gap: 20px;
    position: relative;
    z-index: 1;
}
.contacts-form__field {
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: flex-start;
    padding: 12px 20px;
    gap: 2px;
    width: 100%;
    height: 60px;
    background: #FFFFFF;
    border: 1px solid #D8E3ED;
    border-radius: 10px;
}
.contacts-form__field--textarea {
    height: 85px;
}
.contacts-form__input,
.contacts-form__textarea {
    width: 100%;
    border: none;
    background: transparent;
    font-family: 'Manrope', sans-serif;
    font-style: normal;
    font-weight: 400;
    font-size: 16px;
    line-height: 140%;
    color: #222222;
    outline: none;
    padding: 0;
}
.contacts-form__input::placeholder,
.contacts-form__textarea::placeholder {
    color: #A2A2BF;
}
.contacts-form__textarea {
    resize: none;
    height: 100%;
}
.contacts-form__button {
    display: flex;
    flex-direction: row;
    justify-content: center;
    align-items: center;
    padding: 18px 60px;
    gap: 10px;
    width: 100%;
    height: 60px;
    background: #8A53FF;
    border-radius: 15px;
    border: none;
    font-family: 'Manrope', sans-serif;
    font-style: normal;
    font-weight: 600;
    font-size: 18px;
    line-height: 120%;
    letter-spacing: -0.03em;
    color: #FFFFFF;
    cursor: pointer;
    transition: background-color 0.3s ease;
}
.contacts-form__button:hover:not(:disabled) {
    background: #6832DB;
}
.contacts-form__button:disabled {
    opacity: 0.5;
    cursor: not-allowed;
}
.contacts-form__error {
    color: #DF3614;
    font-family: 'Manrope', sans-serif;
    font-size: 14px;
    margin-top: 5px;
}
.contacts-form__success {
    color: #3ADC49;
    font-family: 'Manrope', sans-serif;
    font-size: 14px;
    margin-top: 5px;
}
.contacts-form__captcha {
    display: flex;
    align-items: center;
    gap: 15px;
}
.contacts-form__captcha img {
    border-radius: 5px;
}
.contacts-form__captcha-input {
    flex: 1;
    padding: 12px 20px;
    border: 1px solid #D8E3ED;
    border-radius: 10px;
    font-family: 'Manrope', sans-serif;
    font-size: 16px;
}
@media only screen and (max-width: 767.9px) {
    .contacts-form__field {
        height: 56px;
    }
    .contacts-form__button {
        padding: 16px 40px;
        height: 56px;
    }
}
</style>
<?php
if (!empty($arResult["ERROR_MESSAGE"])) {
    foreach ($arResult["ERROR_MESSAGE"] as $v) {
        echo '<div class="contacts-form__error">' . $v . '</div>';
    }
}
if (!empty($arResult["OK_MESSAGE"])) {
    echo '<div class="contacts-form__success">' . $arResult["OK_MESSAGE"] . '</div>';
}
?>
<form class="contacts-form" action="<?= POST_FORM_ACTION_URI ?>" method="post" data-form>
    <?= bitrix_sessid_post(); ?>
    <div class="contacts-form__field">
        <input type="text" class="contacts-form__input" name="user_name" value="<?= htmlspecialcharsbx($arResult["AUTHOR_NAME"]) ?>" placeholder="Имя" <?= (in_array("NAME", $arParams["REQUIRED_FIELDS"]) ? "required" : "") ?>>
    </div>
    <div class="contacts-form__field">
        <input type="email" class="contacts-form__input" name="user_email" value="<?= htmlspecialcharsbx($arResult["AUTHOR_EMAIL"]) ?>" placeholder="Email" <?= (in_array("EMAIL", $arParams["REQUIRED_FIELDS"]) ? "required" : "") ?>>
    </div>
    <div class="contacts-form__field">
        <input type="tel" class="contacts-form__input" name="user_phone" value="<?= htmlspecialcharsbx($arResult["AUTHOR_PHONE"] ?? "") ?>" placeholder="+7-(___)-___-__-__" data-tel>
    </div>
    <div class="contacts-form__field contacts-form__field--textarea">
        <textarea class="contacts-form__textarea" name="MESSAGE" placeholder="Комментарий..." <?= (in_array("MESSAGE", $arParams["REQUIRED_FIELDS"]) ? "required" : "") ?>><?= htmlspecialcharsbx($arResult["MESSAGE"] ?? "") ?></textarea>
    </div>
    <?php if ($arParams["USE_CAPTCHA"] == "Y"): ?>
        <div class="contacts-form__captcha">
            <input type="hidden" name="captcha_sid" value="<?= $arResult["capCode"]; ?>"/>
            <img src="/bitrix/tools/captcha.php?captcha_sid=<?= $arResult["capCode"]; ?>" width="180" height="40" alt="CAPTCHA"/>
            <input type="text" class="contacts-form__captcha-input" name="captcha_word" maxlength="50" value="" placeholder="Код с картинки" required>
        </div>
    <?php endif; ?>
    <button class="contacts-form__button" type="submit" disabled="disabled" data-form-submit>Отправить</button>
</form>









