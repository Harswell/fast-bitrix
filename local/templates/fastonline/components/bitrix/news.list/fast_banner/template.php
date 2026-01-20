<?php if (!defined("B_PROLOG_INCLUDED") || B_PROLOG_INCLUDED !== true) die(); ?>
<?php
$defaultImage = !empty($arParams["DEFAULT_IMAGE"]) ? $arParams["DEFAULT_IMAGE"] : "/assets/fastonline_static-main/docs/assets/images/about-img-2.jpg";
$defaultAlt = !empty($arParams["DEFAULT_ALT"]) ? $arParams["DEFAULT_ALT"] : "";

$pictureSrc = $defaultImage;
$pictureAlt = $defaultAlt;

if (!empty($arResult["ITEMS"])) {
    $item = $arResult["ITEMS"][0]; // Берем первый элемент
    $picture = $item["PREVIEW_PICTURE"] ?: $item["DETAIL_PICTURE"];
    if ($picture) {
        $pictureSrc = $picture["SRC"];
        $pictureAlt = $picture["ALT"] ?: $item["NAME"] ?: $defaultAlt;
    }
}
?>
<section class="section mb-150 mbm-100">
    <div class="container">
        <div class="columns">
            <div class="columns__col--12">
                <div class="picture-block picture-block--full">
                    <picture class="picture-block__picture">
                        <img src="<?= htmlspecialchars($pictureSrc) ?>" alt="<?= htmlspecialchars($pictureAlt) ?>">
                    </picture>
                </div>
            </div>
        </div>
    </div>
</section>
