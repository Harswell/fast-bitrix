<?php
$_SERVER["DOCUMENT_ROOT"] = realpath(__DIR__ . "/../..");
$_SERVER["SERVER_NAME"] = "localhost";
$_SERVER["HTTP_HOST"] = "localhost";
$_SERVER["REQUEST_METHOD"] = "CLI";
require $_SERVER["DOCUMENT_ROOT"] . "/bitrix/modules/main/include/prolog_before.php";
$by = "sort";
$order = "asc";
$rs = CSite::GetList($by, $order);
while ($a = $rs->Fetch()) {
    echo $a["LID"] . " " . $a["NAME"] . PHP_EOL;
}

