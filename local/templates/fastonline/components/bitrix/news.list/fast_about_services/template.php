<?php if (!defined("B_PROLOG_INCLUDED") || B_PROLOG_INCLUDED !== true) die(); ?>
<?php if (!empty($arResult["ITEMS"])): ?>
    <?php foreach ($arResult["ITEMS"] as $item):
        $picture = $item["PREVIEW_PICTURE"];
        $pictureSrc = $picture ? $picture["SRC"] : "";
        $pictureAlt = $picture ? $picture["ALT"] : $item["NAME"];
    ?>
        <div class="info">
            <?php if ($pictureSrc): ?>
                <picture class="info__picture">
                    <img src="<?= $pictureSrc ?>" alt="<?= htmlspecialchars($pictureAlt) ?>">
                </picture>
            <?php endif; ?>
            <div class="info__detail">
                <h3 class="info__title"><?= htmlspecialchars($item["NAME"]) ?></h3>
                <?php if ($item["PREVIEW_TEXT"]): ?>
                    <p class="info__text"><?= $item["PREVIEW_TEXT"] ?></p>
                <?php endif; ?>
            </div>
        </div>
    <?php endforeach; ?>
<?php endif; ?>
