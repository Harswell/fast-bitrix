function OnSettingsEditor(settings)
{
    var html = '<table width="100%">';
    html += '<tr><td>Заголовок 1:</td><td><input type="text" name="STATS_TITLE_1" value="' + (settings.STATS_TITLE_1 || '2.3м') + '" style="width:100%"></td></tr>';
    html += '<tr><td>Описание 1:</td><td><input type="text" name="STATS_DESC_1" value="' + (settings.STATS_DESC_1 || 'Скачиваний') + '" style="width:100%"></td></tr>';
    html += '<tr><td>Заголовок 2:</td><td><input type="text" name="STATS_TITLE_2" value="' + (settings.STATS_TITLE_2 || '4.9') + '" style="width:100%"></td></tr>';
    html += '<tr><td>Описание 2:</td><td><input type="text" name="STATS_DESC_2" value="' + (settings.STATS_DESC_2 || 'Рейтинг') + '" style="width:100%"></td></tr>';
    html += '</table>';
    return html;
}
