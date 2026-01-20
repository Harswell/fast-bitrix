<?php if (!defined("B_PROLOG_INCLUDED") || B_PROLOG_INCLUDED !== true) die(); ?>
<form action="<?= $arResult["FORM_ACTION"] ?>">
    <label>
        <input type="search" name="q" id="<?= $arResult["INPUT_ID"] ?>" value="<?= $arResult["QUERY"] ?>" placeholder="Поиск по сайту...">
    </label>
    <button class="search__button" type="submit">
        <svg class="search__button-icon">
            <use xlink:href="/assets/fastonline_static-main/docs/assets/sprite.svg#icon-search"></use>
        </svg>
    </button>
</form>
<?php CJSCore::Init(['search']); ?>

