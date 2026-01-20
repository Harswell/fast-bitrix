<?php if (!defined("B_PROLOG_INCLUDED") || B_PROLOG_INCLUDED !== true) die(); ?>
<?php $sprite = "/assets/fastonline_static-main/docs/assets/sprite.svg"; ?>
<button class="modal__close" type="button" data-fancybox-close>
    <svg class="modal__close-icon">
        <use xlink:href="<?= $sprite ?>#icon-close"></use>
    </svg>
</button>
<div class="modal__inner">
    <div class="modal__title"><?= GetMessage("FAST_MODAL_TITLE") ?: "Заказать обратный звонок"; ?></div>
    <form class="form" action="<?= POST_FORM_ACTION_URI ?>" method="post">
        <?= bitrix_sessid_post(); ?>
        <div class="form__block">
            <label>
                <input type="text" name="user_name" value="<?= htmlspecialcharsbx($arResult["AUTHOR_NAME"]) ?>" placeholder="Имя Отчество" required>
                <span>Имя Отчество</span>
            </label>
            <label>
                <input type="email" name="user_email" value="<?= htmlspecialcharsbx($arResult["AUTHOR_EMAIL"]) ?>" placeholder="Email" required>
                <span>Email</span>
            </label>
            <label>
                <input type="tel" name="user_phone" placeholder="Телефон">
                <span>Телефон</span>
            </label>
            <label>
                <textarea name="MESSAGE" placeholder=""></textarea>
                <span>Комментарий...</span>
            </label>
        </div>
        <div class="form__block form__bottom">
            <div class="form__agreement">
                <label>
                    <input type="checkbox" name="AGREEMENT" required>
                </label>
                <div><?= GetMessage("FAST_MODAL_AGREEMENT") ?: "Соглашаюсь на обработку персональных данных"; ?></div>
            </div>
            <button class="button button--fill button--full-wide" type="submit"><?= GetMessage("FAST_MODAL_SUBMIT") ?: "Отправить"; ?></button>
        </div>
        <?php if (!empty($arResult["ERROR_MESSAGE"])): ?>
            <div class="modal__msg" data-form-error>
                <?php foreach ($arResult["ERROR_MESSAGE"] as $v) echo $v; ?>
            </div>
        <?php endif; ?>
        <?php if ($arResult["OK_MESSAGE"] <> ''): ?>
            <div class="modal__msg" data-form-success><?= $arResult["OK_MESSAGE"] ?></div>
        <?php endif; ?>
        <?php if ($arParams["USE_CAPTCHA"] == "Y"): ?>
            <div class="captcha">
                <input type="hidden" name="captcha_sid" value="<?= $arResult["capCode"]; ?>"/>
                <img src="/bitrix/tools/captcha.php?captcha_sid=<?= $arResult["capCode"]; ?>" width="180" height="40"/>
                <input type="text" name="captcha_word" maxlength="50" value="" placeholder="Код с картинки">
            </div>
        <?php endif; ?>
    </form>
</div>

