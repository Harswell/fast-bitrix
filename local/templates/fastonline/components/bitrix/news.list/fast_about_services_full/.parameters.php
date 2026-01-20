<?php
if (!defined("B_PROLOG_INCLUDED") || B_PROLOG_INCLUDED !== true) die();

$arTemplateParameters = [
    "SECTION_TITLE" => [
        "PARENT" => "BASE",
        "NAME" => "Заголовок секции",
        "TYPE" => "STRING",
        "DEFAULT" => "Наши услуги охватывают не только предоставление готовых решений для интернет-магазинов и веб-сайтов",
    ],
    "STATS" => [
        "PARENT" => "BASE",
        "NAME" => "Статистика",
        "TYPE" => "CUSTOM",
        "JS_FILE" => "/local/templates/fastonline/components/bitrix/news.list/fast_about_services_full/settings.js",
        "JS_EVENT" => "OnSettingsEditor",
        "JS_DATA" => "",
        "DEFAULT" => serialize([
            ["title" => "2.3м", "description" => "Скачиваний"],
            ["title" => "4.9", "description" => "Рейтинг"]
        ]),
    ],
];
