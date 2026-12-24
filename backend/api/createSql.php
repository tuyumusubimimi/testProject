<?php
header('Access-Control-Allow-Origin: ' . getenv('APP_ORIGIN'));
header('Access-Control-Allow-Credentials: true');
header('Access-Control-Allow-Headers: Content-Type, Authorization');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Content-Type: application/json; charset=utf-8');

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

$data = getExcelData($fileTmp);
print_r($data);

function getExcelData($filePath){
    $spreadsheet = IOFactory::load($filePath);
    $sheetNames = $spreadsheet->getSheetNames();

    $dataArray = [];
    foreach($sheetNames as $sheetName){
        $sheet = $spreadsheet->getSheetByName($sheetName);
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
        $dataArray[] = $data;
    }
    return $dataArray;
}