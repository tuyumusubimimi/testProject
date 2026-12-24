<?php
header('Access-Control-Allow-Origin: ' . getenv('APP_ORIGIN'));
header('Access-Control-Allow-Credentials: true');
header('Access-Control-Allow-Headers: Content-Type, Authorization');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header("Vary: Origin");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

session_start();

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);

    echo json_encode([
        'success' => false,
        'message' => 'POSTメソッドで送信してください'
    ]);

    exit;
}

if(!isset($_FILES['upload_file'])){
    echo json_encode(['success' => false, 'message' => 'アップロードに失敗しました。']);
    exit;
}

require_once('../vendor/autoload.php');

use PhpOffice\PhpSpreadsheet\IOFactory;

$file = $_FILES['upload_file'];
$fileName = $file['name'];
$fileTmp = $file['tmp_name'];

$spreadsheet = IOFactory::load($fileTmp);
$sheetNames = $spreadsheet->getSheetNames();
$now = new DateTime('now', new DateTimeZone('Asia/Tokyo'));
$datetime = $now->format('YmdHis');
$sqlFileName = 'upload_data_' . $datetime . '.sql';
$sql = '';
foreach($sheetNames as $sheetName){
    $sheet = $spreadsheet->getSheetByName($sheetName);
    $sheetData = getSheetData($sheet);
    $sql .= createSqlData($sheetName, $sheetData);
}

// ダウンロード用ヘッダー
header("Content-Type: application/sql; charset=utf-8");
header('Content-Disposition: attachment; filename="' . $sqlFileName . '"');

echo $sql;
exit;

/**
 * Excelのsheetのデータを配列として取得
 * @param object $sheet sheetオブジェクト
 * @return array
 */
function getSheetData($sheet){
    // データが存在する最終行・最終列を取得
    $highestRow = $sheet->getHighestDataRow();       // 例: 10
    $highestColumn = $sheet->getHighestDataColumn(); // 例: 'D'

    // データがある範囲だけを2次元配列として取得
    $data = $sheet->rangeToArray(
        "A1:{$highestColumn}{$highestRow}",
        '',  // 空セルに代入する値
        true,  // 数式を計算結果として取得するか
        true,  // 表示形式（日付など）をフォーマット済み文字列で取得するか
        false  // trueにするとキーが 'A', 'B'... になる
    );
    return $data;
}

/**
 * SqlファイルにSQLを書き込む
 * @param string $sheetName シート名（テーブル名として使用）
 * @param array $data シート一枚分のデータ
 * @return string
 */
function createSqlData($sheetName, $data){
    $SEPARATOR = ',';

    $colmnNames = '';
    $isColmnData = true;
    $sql = '';
    $isColumn = true;
    foreach($data as $row){
        if($isColmnData){
            $colmnNames = joinData($row, $SEPARATOR, $isColumn);
            $isColmnData = false;
            continue;
        }

        $values = joinData($row, $SEPARATOR, !$isColumn);
        $sql .= 'Insert into ' . $sheetName . ' (' . $colmnNames . ') values (' . $values . ');' . PHP_EOL;
    }
    return $sql;
}

/**
 * データを結合する
 * @param array $data 結合するデータ
 * @param string $separator 区切り文字
 * @return string
 */
function joinData($data, $separator, $isColumn = true){
    $isFirst = true;
    $joinData = '';
    $quotationMark = $isColumn ? '' : "'";
    foreach($data as $value){
        if($isFirst){
            $isFirst = false;
        }else{
            $joinData .= $separator;
        }
        $joinData .= $quotationMark . $value . $quotationMark;
    }
    return $joinData;
}