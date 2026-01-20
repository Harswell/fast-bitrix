<?php
if (!defined("B_PROLOG_INCLUDED") || B_PROLOG_INCLUDED !== true) die();

/** @var array $arParams */
/** @var array $arResult */
/** @var CBitrixComponentTemplate $this */

// Обработка свойства CONTENT (множественное)
$arResult["CONTENT_BLOCKS"] = array();
$arResult["CONTENT_NAVIGATION"] = array();

// Предварительная обработка CONTENT_PICTURE - отдельное множественное свойство типа файл
// Обрабатываем его независимо от CONTENT, но сопоставляем по индексу
$arResult["PROCESSED_CONTENT_PICTURES"] = array();

// Получаем значения CONTENT_PICTURE напрямую через CIBlockElement::GetProperty
// так как компонент может не обрабатывать множественные свойства типа файл автоматически
$contentPictures = array();

if (!empty($arResult["ID"]) && !empty($arResult["IBLOCK_ID"])) {
    CModule::IncludeModule("iblock");
    $dbProps = CIBlockElement::GetProperty(
        $arResult["IBLOCK_ID"],
        $arResult["ID"],
        array("sort" => "asc"),
        array("CODE" => "CONTENT_PICTURE")
    );
    
    if ($dbProps) {
        while ($arProp = $dbProps->Fetch()) {
            // Для множественных свойств типа файл каждое значение возвращается отдельной строкой
            if (!empty($arProp["VALUE"]) && is_numeric($arProp["VALUE"])) {
                $contentPictures[] = intval($arProp["VALUE"]);
            }
        }
    }
}

// Если не получилось через GetProperty, пробуем из PROPERTIES
if (empty($contentPictures) && !empty($arResult["PROPERTIES"]["CONTENT_PICTURE"])) {
    $contentPictureProp = $arResult["PROPERTIES"]["CONTENT_PICTURE"];
    $contentPictures = $contentPictureProp["VALUE"] ?? array();
}

// Обрабатываем полученные значения
if (!empty($contentPictures)) {
    // Если VALUE - массив (множественное свойство)
    if (is_array($contentPictures) && count($contentPictures) > 0) {
        foreach ($contentPictures as $picIndex => $picValue) {
            // Если значения получены через GetProperty, они уже в виде массива ID
            // Если из PROPERTIES, могут быть в разных форматах
            $pictureSrc = "";
            $pictureAlt = "";
            $pictureTitle = "";
            
            // Если это ID файла (число)
            if (is_numeric($picValue)) {
                $arFile = CFile::GetFileArray($picValue);
                if ($arFile) {
                    $pictureSrc = CFile::GetPath($picValue);
                    $pictureAlt = $arFile["ORIGINAL_NAME"] ?? "";
                    $pictureTitle = $arFile["ORIGINAL_NAME"] ?? "";
                }
            }
            // Если это уже обработанный массив с SRC
            elseif (is_array($picValue)) {
                if (!empty($picValue["SRC"])) {
                    $pictureSrc = $picValue["SRC"];
                    $pictureAlt = $picValue["ALT"] ?? $picValue["ORIGINAL_NAME"] ?? "";
                    $pictureTitle = $picValue["TITLE"] ?? $picValue["ORIGINAL_NAME"] ?? "";
                } elseif (!empty($picValue["ID"])) {
                    // Если есть ID в массиве
                    $arFile = CFile::GetFileArray($picValue["ID"]);
                    if ($arFile) {
                        $pictureSrc = CFile::GetPath($picValue["ID"]);
                        $pictureAlt = $arFile["ORIGINAL_NAME"] ?? "";
                        $pictureTitle = $arFile["ORIGINAL_NAME"] ?? "";
                    }
                }
            }
            
            // Сохраняем обработанное изображение по индексу
            if (!empty($pictureSrc)) {
                $arResult["PROCESSED_CONTENT_PICTURES"][$picIndex] = array(
                    "SRC" => $pictureSrc,
                    "ALT" => $pictureAlt,
                    "TITLE" => $pictureTitle,
                );
            }
        }
    }
    // Если одно значение (не массив)
    elseif (!empty($contentPictures) && !is_array($contentPictures)) {
        $pictureSrc = "";
        $pictureAlt = "";
        $pictureTitle = "";
        
        // Если это ID
        if (is_numeric($contentPictures)) {
            $arFile = CFile::GetFileArray($contentPictures);
            if ($arFile) {
                $pictureSrc = CFile::GetPath($contentPictures);
                $pictureAlt = $arFile["ORIGINAL_NAME"] ?? "";
                $pictureTitle = $arFile["ORIGINAL_NAME"] ?? "";
            }
        }
        
        if (!empty($pictureSrc)) {
            $arResult["PROCESSED_CONTENT_PICTURES"][0] = array(
                "SRC" => $pictureSrc,
                "ALT" => $pictureAlt,
                "TITLE" => $pictureTitle,
            );
        }
    }
}

if (!empty($arResult["PROPERTIES"]["CONTENT"])) {
    $contentProp = $arResult["PROPERTIES"]["CONTENT"];
    $contentValues = $contentProp["VALUE"] ?? array();
    $contentDescriptions = $contentProp["DESCRIPTION"] ?? array();
    
    // Если VALUE - массив (множественное свойство)
    if (is_array($contentValues) && count($contentValues) > 0) {
        foreach ($contentValues as $index => $value) {
            // Получаем описание (DESCRIPTION) для каждого значения - это текст контента
            $description = "";
            if (is_array($contentDescriptions) && isset($contentDescriptions[$index])) {
                $description = $contentDescriptions[$index];
            } elseif (!is_array($contentDescriptions) && $index == 0 && !empty($contentDescriptions)) {
                // Если DESCRIPTION не массив, но есть значение
                $description = $contentDescriptions;
            }
            
            // Пропускаем пустые значения
            if (empty($value)) {
                continue;
            }
            
            // VALUE - это заголовок, DESCRIPTION - это текст контента
            // Создаем якорь из заголовка (VALUE)
            $anchor = "content-" . ($index + 1);
            if (!empty($value)) {
                // Создаем якорь из VALUE (заголовка)
                $anchor = CUtil::translit(strip_tags($value), "ru", array(
                    "max_len" => 50,
                    "change_case" => false,
                    "replace_space" => "-",
                    "replace_other" => "-",
                    "delete_repeat_replace" => true,
                    "use_google" => false,
                ));
                // Убираем двойные дефисы и делаем lowercase
                $anchor = strtolower(preg_replace('/-+/', '-', trim($anchor, '-')));
                if (empty($anchor)) {
                    $anchor = "content-" . ($index + 1);
                }
            }
            
            // Получаем изображение из обработанных CONTENT_PICTURE для этого блока
            $pictureSrc = "";
            $pictureAlt = "";
            $pictureTitle = "";
            
            if (!empty($arResult["PROCESSED_CONTENT_PICTURES"]) && isset($arResult["PROCESSED_CONTENT_PICTURES"][$index])) {
                $pictureData = $arResult["PROCESSED_CONTENT_PICTURES"][$index];
                if (is_array($pictureData) && !empty($pictureData["SRC"])) {
                    $pictureSrc = $pictureData["SRC"];
                    $pictureAlt = $pictureData["ALT"] ?? $arResult["NAME"] ?? "";
                    $pictureTitle = $pictureData["TITLE"] ?? $arResult["NAME"] ?? "";
                }
            }
            
            // TITLE = VALUE (заголовок), CONTENT = DESCRIPTION (текст)
            $arResult["CONTENT_BLOCKS"][] = array(
                "ID" => $index + 1,
                "CONTENT" => $description, // Текст контента из DESCRIPTION
                "TITLE" => $value, // Заголовок из VALUE
                "ANCHOR" => $anchor,
                "PICTURE_SRC" => $pictureSrc,
                "PICTURE_ALT" => $pictureAlt,
                "PICTURE_TITLE" => $pictureTitle,
            );
            
            // Добавляем в навигацию - используем VALUE (заголовок)
            $navTitle = strip_tags($value);
            if (mb_strlen($navTitle) > 60) {
                $navTitle = mb_substr($navTitle, 0, 60) . "...";
            }
            
            if (!empty($navTitle)) {
                $arResult["CONTENT_NAVIGATION"][] = array(
                    "TITLE" => $navTitle,
                    "ANCHOR" => $anchor,
                );
            }
        }
    } elseif (!empty($contentValues) && !is_array($contentValues)) {
        // Если одно значение (не массив)
        // VALUE - это заголовок, DESCRIPTION - это текст контента
        $description = "";
        if (!empty($contentDescriptions)) {
            $description = is_array($contentDescriptions) ? ($contentDescriptions[0] ?? "") : $contentDescriptions;
        }
        
        // Создаем якорь из VALUE (заголовка)
        $anchor = "content-1";
        if (!empty($contentValues)) {
            $anchor = CUtil::translit(strip_tags($contentValues), "ru", array(
                "max_len" => 50,
                "change_case" => false,
                "replace_space" => "-",
                "replace_other" => "-",
                "delete_repeat_replace" => true,
                "use_google" => false,
            ));
            $anchor = strtolower(preg_replace('/-+/', '-', trim($anchor, '-')));
            if (empty($anchor)) {
                $anchor = "content-1";
            }
        }
        
        // Получаем изображение из обработанных CONTENT_PICTURE
        $pictureSrc = "";
        $pictureAlt = "";
        $pictureTitle = "";
        
        if (!empty($arResult["PROCESSED_CONTENT_PICTURES"]) && isset($arResult["PROCESSED_CONTENT_PICTURES"][0])) {
            $pictureData = $arResult["PROCESSED_CONTENT_PICTURES"][0];
            if (is_array($pictureData) && !empty($pictureData["SRC"])) {
                $pictureSrc = $pictureData["SRC"];
                $pictureAlt = $pictureData["ALT"] ?? $arResult["NAME"] ?? "";
                $pictureTitle = $pictureData["TITLE"] ?? $arResult["NAME"] ?? "";
            }
        }
        
        // TITLE = VALUE (заголовок), CONTENT = DESCRIPTION (текст)
        $arResult["CONTENT_BLOCKS"][] = array(
            "ID" => 1,
            "CONTENT" => $description, // Текст контента из DESCRIPTION
            "TITLE" => $contentValues, // Заголовок из VALUE
            "ANCHOR" => $anchor,
            "PICTURE_SRC" => $pictureSrc,
            "PICTURE_ALT" => $pictureAlt,
            "PICTURE_TITLE" => $pictureTitle,
        );
        
        // Добавляем в навигацию - используем VALUE (заголовок)
        $navTitle = strip_tags($contentValues);
        if (mb_strlen($navTitle) > 60) {
            $navTitle = mb_substr($navTitle, 0, 60) . "...";
        }
        
        if (!empty($navTitle)) {
            $arResult["CONTENT_NAVIGATION"][] = array(
                "TITLE" => $navTitle,
                "ANCHOR" => $anchor,
            );
        }
    }
}

// Обработка DETAIL_PICTURE
$arResult["DETAIL_PICTURE_SRC"] = "";
$arResult["DETAIL_PICTURE_ALT"] = "";
$arResult["DETAIL_PICTURE_TITLE"] = "";

if (!empty($arResult["DETAIL_PICTURE"])) {
    if (is_array($arResult["DETAIL_PICTURE"])) {
        // Если уже массив
        if (!empty($arResult["DETAIL_PICTURE"]["SRC"])) {
            $arResult["DETAIL_PICTURE_SRC"] = $arResult["DETAIL_PICTURE"]["SRC"];
            $arResult["DETAIL_PICTURE_ALT"] = $arResult["DETAIL_PICTURE"]["ALT"] ?? $arResult["NAME"] ?? "";
            $arResult["DETAIL_PICTURE_TITLE"] = $arResult["DETAIL_PICTURE"]["TITLE"] ?? $arResult["NAME"] ?? "";
        } elseif (!empty($arResult["DETAIL_PICTURE"]["ID"])) {
            $arFile = CFile::GetFileArray($arResult["DETAIL_PICTURE"]["ID"]);
            if ($arFile) {
                $arResult["DETAIL_PICTURE_SRC"] = CFile::GetPath($arResult["DETAIL_PICTURE"]["ID"]);
                $arResult["DETAIL_PICTURE_ALT"] = $arFile["ORIGINAL_NAME"] ?? $arResult["NAME"] ?? "";
                $arResult["DETAIL_PICTURE_TITLE"] = $arFile["ORIGINAL_NAME"] ?? $arResult["NAME"] ?? "";
            }
        }
    } elseif (is_numeric($arResult["DETAIL_PICTURE"])) {
        // Если ID
        $arFile = CFile::GetFileArray($arResult["DETAIL_PICTURE"]);
        if ($arFile) {
            $arResult["DETAIL_PICTURE_SRC"] = CFile::GetPath($arResult["DETAIL_PICTURE"]);
            $arResult["DETAIL_PICTURE_ALT"] = $arFile["ORIGINAL_NAME"] ?? $arResult["NAME"] ?? "";
            $arResult["DETAIL_PICTURE_TITLE"] = $arFile["ORIGINAL_NAME"] ?? $arResult["NAME"] ?? "";
        }
    }
}

// Форматирование даты
$arResult["FORMATTED_DATE"] = "";
if (!empty($arResult["ACTIVE_FROM"])) {
    $timestamp = MakeTimeStamp($arResult["ACTIVE_FROM"]);
    $months = array(
        1 => "января", 2 => "февраля", 3 => "марта", 4 => "апреля",
        5 => "мая", 6 => "июня", 7 => "июля", 8 => "августа",
        9 => "сентября", 10 => "октября", 11 => "ноября", 12 => "декабря"
    );
    $day = date("d", $timestamp);
    $month = $months[(int)date("m", $timestamp)];
    $year = date("Y", $timestamp);
    $arResult["FORMATTED_DATE"] = $day . " " . $month . " " . $year;
}
