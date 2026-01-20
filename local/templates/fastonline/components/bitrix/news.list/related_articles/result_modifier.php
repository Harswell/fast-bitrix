<?php
if (!defined("B_PROLOG_INCLUDED") || B_PROLOG_INCLUDED !== true) die();

/** @var array $arParams */
/** @var array $arResult */
/** @var CBitrixComponentTemplate $this */

if (empty($arResult["ITEMS"])) {
    return;
}

// Маппинг значений из инфоблока на названия категорий
$arResult["CATEGORY_MAPPING"] = array(
    "Новости" => "Статьи",
    "Обновление" => "Обновления",
    "Обновления" => "Обновления",
    "Видео" => "Видео",
    "Акции и скидки" => "Акции и скидки",
    "События" => "События",
);

// Обработка изображений и данных для каждого элемента
foreach ($arResult["ITEMS"] as $key => $arItem) {
    // Обработка категории
    $category = "";
    if (!empty($arItem["PROPERTIES"]["NEWS_CATEGORY"])) {
        $prop = $arItem["PROPERTIES"]["NEWS_CATEGORY"];
        
        // Если свойство типа "Список", используем VALUE_ENUM
        if (!empty($prop["VALUE_ENUM"])) {
            $category = $prop["VALUE_ENUM"];
        }
        // Если VALUE - это массив, берем первое значение
        elseif (is_array($prop["VALUE"]) && !empty($prop["VALUE"])) {
            $category = is_array($prop["VALUE"][0]) ? $prop["VALUE"][0] : $prop["VALUE"][0];
        }
        // Если VALUE - строка или число
        elseif (!empty($prop["VALUE"])) {
            $category = $prop["VALUE"];
        }
        
        // Применяем маппинг
        if (!empty($category) && isset($arResult["CATEGORY_MAPPING"][$category])) {
            $category = $arResult["CATEGORY_MAPPING"][$category];
        }
    }
    
    $arResult["ITEMS"][$key]["CATEGORY"] = $category ?: "Статьи";
    
    // Обработка изображения
    $arResult["ITEMS"][$key]["PREVIEW_PICTURE_SRC"] = "";
    if (!empty($arItem["PREVIEW_PICTURE"])) {
        if (is_array($arItem["PREVIEW_PICTURE"])) {
            if (!empty($arItem["PREVIEW_PICTURE"]["SRC"])) {
                $arResult["ITEMS"][$key]["PREVIEW_PICTURE_SRC"] = $arItem["PREVIEW_PICTURE"]["SRC"];
            } elseif (!empty($arItem["PREVIEW_PICTURE"]["ID"])) {
                $arResult["ITEMS"][$key]["PREVIEW_PICTURE_SRC"] = CFile::GetPath($arItem["PREVIEW_PICTURE"]["ID"]);
            }
        } elseif (is_numeric($arItem["PREVIEW_PICTURE"])) {
            $arResult["ITEMS"][$key]["PREVIEW_PICTURE_SRC"] = CFile::GetPath($arItem["PREVIEW_PICTURE"]);
        }
    }
    
    // Форматирование даты
    $arResult["ITEMS"][$key]["FORMATTED_DATE"] = "";
    if (!empty($arItem["ACTIVE_FROM"])) {
        $timestamp = MakeTimeStamp($arItem["ACTIVE_FROM"]);
        $months = array(
            1 => "янв", 2 => "фев", 3 => "мар", 4 => "апр",
            5 => "мая", 6 => "июн", 7 => "июл", 8 => "авг",
            9 => "сен", 10 => "окт", 11 => "ноя", 12 => "дек"
        );
        $day = date("d", $timestamp);
        $month = $months[(int)date("m", $timestamp)];
        $year = date("Y", $timestamp);
        $arResult["ITEMS"][$key]["FORMATTED_DATE"] = $day . " " . $month . " " . $year;
    }
    
    // Время чтения (можно вычислить из длины текста или взять из свойства)
    $arResult["ITEMS"][$key]["READING_TIME"] = "7 минут"; // По умолчанию, можно вычислить
    
    // Определение highlight (если нужно)
    $arResult["ITEMS"][$key]["IS_HIGHLIGHT"] = false;
}
