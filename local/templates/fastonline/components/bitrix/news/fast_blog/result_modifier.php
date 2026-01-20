<?php
if (!defined("B_PROLOG_INCLUDED") || B_PROLOG_INCLUDED !== true) die();

/** @var array $arParams */
/** @var array $arResult */
/** @var CBitrixComponentTemplate $this */

// Обработка только для режима списка (news.php)
// Проверяем наличие ITEMS и что мы в режиме списка
if (!empty($arResult["ITEMS"]) && (empty($arResult["VARIABLES"]["ELEMENT_ID"]) && empty($arResult["VARIABLES"]["ELEMENT_CODE"]))) {
    // Маппинг значений из инфоблока на названия вкладок
    $arResult["CATEGORY_MAPPING"] = array(
        "Новости" => "Статьи",           // В инфоблоке "Новости" -> вкладка "Статьи"
        "Обновление" => "Обновления",     // В инфоблоке "Обновление" -> вкладка "Обновления"
        "Обновления" => "Обновления",     // На случай если уже во множественном числе
        "Видео" => "Видео",
        "Акции и скидки" => "Акции и скидки",
        "События" => "События",
    );

    // Получаем все уникальные категории для вкладок
    $arResult["CATEGORIES"] = array();
    $arResult["ALL_CATEGORIES"] = array("Все", "Статьи", "Обновления", "Акции и скидки", "События", "Видео");

    foreach ($arResult["ITEMS"] as $item) {
        if (!empty($item["PROPERTIES"]["NEWS_CATEGORY"])) {
            $prop = $item["PROPERTIES"]["NEWS_CATEGORY"];
            $cat = "";
            
            // Если свойство типа "Список", используем VALUE_ENUM
            if (!empty($prop["VALUE_ENUM"])) {
                $cat = $prop["VALUE_ENUM"];
            }
            // Если VALUE - это массив, берем первое значение
            elseif (is_array($prop["VALUE"]) && !empty($prop["VALUE"])) {
                $cat = is_array($prop["VALUE"][0]) ? $prop["VALUE"][0] : $prop["VALUE"][0];
            }
            // Если VALUE - строка или число
            elseif (!empty($prop["VALUE"])) {
                $cat = $prop["VALUE"];
            }
            
            if (!empty($cat) && !in_array($cat, $arResult["CATEGORIES"])) {
                $arResult["CATEGORIES"][] = $cat;
            }
        }
    }

    // Обработка изображений и данных для каждого элемента
    foreach ($arResult["ITEMS"] as $key => &$arItem) {
        // Обработка изображений
        if (!empty($arItem["PREVIEW_PICTURE"])) {
            if (is_array($arItem["PREVIEW_PICTURE"])) {
                // Если уже массив с src
                if (empty($arItem["PREVIEW_PICTURE"]["src"])) {
                    $arFile = CFile::GetFileArray($arItem["PREVIEW_PICTURE"]["ID"]);
                    if ($arFile) {
                        $arItem["PREVIEW_PICTURE"] = CFile::ResizeImageGet(
                            $arFile,
                            array("width" => 330, "height" => 210),
                            BX_RESIZE_IMAGE_EXACT,
                            true
                        );
                    }
                }
            } else {
                // Если ID
                $arFile = CFile::GetFileArray($arItem["PREVIEW_PICTURE"]);
                if ($arFile) {
                    $arItem["PREVIEW_PICTURE"] = CFile::ResizeImageGet(
                        $arFile,
                        array("width" => 330, "height" => 210),
                        BX_RESIZE_IMAGE_EXACT,
                        true
                    );
                }
            }
        }
        
        // Получаем URL изображения
        $arItem["PREVIEW_PICTURE_SRC"] = "";
        if (!empty($arItem["PREVIEW_PICTURE"])) {
            if (is_array($arItem["PREVIEW_PICTURE"]) && !empty($arItem["PREVIEW_PICTURE"]["src"])) {
                $arItem["PREVIEW_PICTURE_SRC"] = $arItem["PREVIEW_PICTURE"]["src"];
            } elseif (is_numeric($arItem["PREVIEW_PICTURE"])) {
                $arFile = CFile::GetFileArray($arItem["PREVIEW_PICTURE"]);
                if ($arFile) {
                    $resized = CFile::ResizeImageGet(
                        $arFile,
                        array("width" => 330, "height" => 210),
                        BX_RESIZE_IMAGE_EXACT,
                        true
                    );
                    $arItem["PREVIEW_PICTURE_SRC"] = $resized["src"] ?? "";
                }
            }
        }
        
        // Получаем категорию из инфоблока
        $originalCategory = "Новости"; // Значение по умолчанию
        
        if (!empty($arItem["PROPERTIES"]["NEWS_CATEGORY"])) {
            $prop = $arItem["PROPERTIES"]["NEWS_CATEGORY"];
            
            // Если свойство типа "Список", используем VALUE_ENUM (текстовое значение)
            if (!empty($prop["VALUE_ENUM"])) {
                $originalCategory = $prop["VALUE_ENUM"];
            }
            // Если VALUE - это массив (множественное свойство), берем первое значение
            elseif (is_array($prop["VALUE"]) && !empty($prop["VALUE"])) {
                $originalCategory = is_array($prop["VALUE"][0]) ? $prop["VALUE"][0] : $prop["VALUE"][0];
            }
            // Если VALUE - строка или число
            elseif (!empty($prop["VALUE"])) {
                $originalCategory = $prop["VALUE"];
            }
        }
        
        // Сохраняем оригинальную категорию для отображения
        $arItem["CATEGORY"] = $originalCategory;
        
        // Маппим категорию для фильтрации (значение из инфоблока -> название вкладки)
        $arItem["FILTER_CATEGORY"] = isset($arResult["CATEGORY_MAPPING"][$originalCategory]) 
            ? $arResult["CATEGORY_MAPPING"][$originalCategory] 
            : $originalCategory;
        
        // Форматирование даты
        $arItem["FORMATTED_DATE"] = "";
        if (!empty($arItem["ACTIVE_FROM"])) {
            $timestamp = MakeTimeStamp($arItem["ACTIVE_FROM"]);
            $months = array(
                1 => "января", 2 => "февраля", 3 => "марта", 4 => "апреля",
                5 => "мая", 6 => "июня", 7 => "июля", 8 => "августа",
                9 => "сентября", 10 => "октября", 11 => "ноября", 12 => "декабря"
            );
            $day = date("d", $timestamp);
            $month = $months[(int)date("m", $timestamp)];
            $year = date("Y", $timestamp);
            $arItem["FORMATTED_DATE"] = $day . " " . $month . " " . $year;
        }
        
        // Определяем, является ли элемент выделенным (первый)
        $arItem["IS_HIGHLIGHT"] = ($key === 0);
    }
    unset($arItem);

    // Получаем текущую категорию из GET
    $arResult["CURRENT_CATEGORY"] = !empty($_GET["category"]) ? $_GET["category"] : "";
}
