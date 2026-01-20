<?php
if (!defined("B_PROLOG_INCLUDED") || B_PROLOG_INCLUDED !== true) {
    die();
}

/** @var array $arParams */
/** @var array $arResult */

if (empty($arResult["ITEMS"])) {
    return;
}

$arResult["DEFAULT_IMAGE"] = "/assets/fastonline_static-main/docs/assets/images/preview-1.png";
$arResult["ALL_CATEGORIES"] = ["Все"];

foreach ($arResult["ITEMS"] as &$arItem) {
    $categories = [];

    if (!empty($arItem["DISPLAY_PROPERTIES"]["CATEGORY"]["DISPLAY_VALUE"])) {
        $displayValue = $arItem["DISPLAY_PROPERTIES"]["CATEGORY"]["DISPLAY_VALUE"];
        $categories = is_array($displayValue) ? $displayValue : [$displayValue];
    } elseif (!empty($arItem["PROPERTIES"]["CATEGORY"])) {
        $prop = $arItem["PROPERTIES"]["CATEGORY"];
        if (!empty($prop["VALUE_ENUM"])) {
            $categories = is_array($prop["VALUE_ENUM"]) ? $prop["VALUE_ENUM"] : [$prop["VALUE_ENUM"]];
        } elseif (is_array($prop["VALUE"]) && !empty($prop["VALUE"])) {
            $categories = $prop["VALUE"];
        } elseif (!empty($prop["VALUE"])) {
            $categories = [$prop["VALUE"]];
        }
    }

    $categories = array_values(array_filter(array_map("trim", $categories)));
    $arItem["CATEGORY"] = $categories;
    $arItem["FILTER_CATEGORY"] = $categories;

    foreach ($categories as $category) {
        if ($category && !in_array($category, $arResult["ALL_CATEGORIES"], true)) {
            $arResult["ALL_CATEGORIES"][] = $category;
        }
    }

    $arItem["PREVIEW_PICTURE_SRC"] = "";
    if (!empty($arItem["PREVIEW_PICTURE"])) {
        $fileId = is_array($arItem["PREVIEW_PICTURE"]) ? ($arItem["PREVIEW_PICTURE"]["ID"] ?? null) : $arItem["PREVIEW_PICTURE"];
        if ($fileId) {
            $file = CFile::GetFileArray($fileId);
            if ($file) {
                $resized = CFile::ResizeImageGet(
                    $file,
                    ["width" => 420, "height" => 315],
                    BX_RESIZE_IMAGE_EXACT,
                    true
                );
                $arItem["PREVIEW_PICTURE_SRC"] = $resized["src"] ?? "";
            }
        }
    }
}
unset($arItem);
