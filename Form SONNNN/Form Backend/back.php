<?php
require 'vendor/autoload.php';

use PhpOffice\PhpSpreadsheet\IOFactory;
use PhpOffice\PhpSpreadsheet\Spreadsheet;
use PhpOffice\PhpSpreadsheet\Writer\Xlsx;
error_reporting(E_ALL);
ini_set('display_errors', 0);
// --- CORS Headers ---
header('Access-Control-Allow-Origin: http://127.0.0.1:5500');
header('Access-Control-Allow-Headers: Content-Type');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Credentials: true');


if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

// --- Read Excel path from INI file ---
$ini = parse_ini_file('backend.ini');
$path_to_excel = $ini['xlsx_path'] ?? null;

// --- Validate file path ---

// --- Only handle POST requests ---
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    header('Content-Type: application/json');

    $data = json_decode(file_get_contents('php://input'), true);

    $name = $data['name'] ?? '';
    $surname = $data['surname'] ?? '';
    $phone = $data['telefon'] ?? '';
    $dosyaNo = $data['dosyaNo'] ?? '';
    $message = $data['message'] ?? '';
    $tur = $data['tur'] ?? '';
    $created_at = date('Y-m-d H:i:s')??'';
    $updated_at = date('Y-m-d H:i:s')??'';
    
    $id= uniqid();

    /*if (!file_exists($xlsx_path)) {
        echo "File does not exist: $xlsx_path";
        exit;
    }*/
    // --- Write data to Excel ---
    try {
        if (file_exists($path_to_excel)) {
            $spreadsheet = IOFactory::load($path_to_excel);
            $sheet = $spreadsheet->getActiveSheet();
        } else {
            $spreadsheet = new Spreadsheet();
            $sheet = $spreadsheet->getActiveSheet();
            
            // --- Set header row ---
            $sheet->setCellValue('A1', 'ID');
            $sheet->setCellValue('B1', 'Şikayet Türü');
            $sheet->setCellValue('C1', 'Ad');
            $sheet->setCellValue('D1', 'Soyad');
            $sheet->setCellValue('E1', 'Telefon');
            $sheet->setCellValue('F1', 'Dosya No');
            $sheet->setCellValue('G1', 'Message');
            $sheet->setCellValue('H1', 'created_at');
            $sheet->setCellValue('I1', 'updated_at');
            
            $writer = new Xlsx($spreadsheet);
            $writer->save('şikayetler.xlsx');
        }

        $nextRow = bosHucreDöndür($sheet);
        $sheet->setCellValue('A' . $nextRow, $id);
        $sheet->setCellValue('B' . $nextRow, $tur);
        $sheet->setCellValue('C' . $nextRow, $name);
        $sheet->setCellValue('D' . $nextRow, $surname);
        $sheet->setCellValue('E' . $nextRow, $phone);
        $sheet->setCellValue('F' . $nextRow, $dosyaNo);
        $sheet->setCellValue('G' . $nextRow, $message);
        $sheet->setCellValue('H' . $nextRow, $created_at);
        $sheet->setCellValue('I' . $nextRow, $updated_at);
    } catch (Exception $e) {
        http_response_code(500);
        echo json_encode([
        'success' => false,
        'message' => $e->getMessage()
        ]);
        exit;
    }
        // --- Save the spreadsheet ---
        $writer = new Xlsx($spreadsheet);
        $writer->save($path_to_excel);

    // --- Success Response ---
    echo json_encode([
        'success' => true,
        'message' => 'OK'
    ]);
    exit;
}
function bosHucreDöndür($worksheet) {
    $row = 1;
    while ($worksheet->getCell('A' . $row)->getValue() !== null && $worksheet->getCell('A' . $row)->getValue() !== '') {
        $row++;
        
    }
    return $row;
}


/*

-----------------Eski KPS Public kodu---------------------



if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    
}
error_reporting(E_ALL);
ini_set('display_errors', 1);

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    header('Content-Type: application/json');
    
    try {
        $tckno = $_POST['tckno'] ?? '';
        $ad = $_POST['ad'] ?? '';
        $soyad = $_POST['soyad'] ?? '';
        $dogum_yili = $_POST['dogum_yili'] ?? '';
        
        $response = ["success" => false, "message" => ""];

        if (!preg_match('/^[1-9][0-9]{10}$/', $tckno)) {
            $response["message"] = "TC Kimlik No geçersiz. 11 haneli bir sayı giriniz.";
            echo json_encode($response, JSON_UNESCAPED_UNICODE);
            exit;
        }

        // WSDL'i önce indir ve temizle (SOAP bug fix)
        $wsdl_url = 'https://tckimlik.nvi.gov.tr/Service/KPSPublic.asmx?WSDL';
        $wsdl_content = file_get_contents($wsdl_url);
        
        // &nbsp; entity hatasını düzelt
        $wsdl_content = str_replace('&nbsp;', '&#160;', $wsdl_content);
        
        // Geçici dosyaya kaydet
        $temp_wsdl = tempnam(sys_get_temp_dir(), 'wsdl');
        file_put_contents($temp_wsdl, $wsdl_content);
        
        // SOAP Client'i temp dosya ile oluştur
        $client = new SoapClient($temp_wsdl, [
            'exceptions' => true,
            'trace' => 1,
            'cache_wsdl' => WSDL_CACHE_NONE
        ]);
        
        $params = [
            'TCKimlikNo' => (int)$tckno,
            'Ad' => mb_strtoupper($ad, 'UTF-8'),
            'Soyad' => mb_strtoupper($soyad, 'UTF-8'),
            'DogumYili' => (int)$dogum_yili
        ];
        
        $result = $client->TCKimlikNoDogrula($params);
        
        // Temp dosyayı sil
        unlink($temp_wsdl);
        
        if ($result->TCKimlikNoDogrulaResult) {
            $response["success"] = true;
            $response["message"] = "TC Kimlik No başarıyla doğrulandı!";
        } else {
            $response["success"] = false;
            $response["message"] = "TC Kimlik No doğrulanamadı. Lütfen bilgilerinizi kontrol edin (Ad, Soyad büyük harfle girilmelidir).";
        }
        
    } catch (SoapFault $e) {
        $response["success"] = false;
        $response["message"] = "SOAP Hatası: " . $e->getMessage();
    } catch (Exception $e) {
        $response["success"] = false;
        $response["message"] = "Hata: " . $e->getMessage();
    }
    
    echo json_encode($response, JSON_UNESCAPED_UNICODE);
    exit;
}

http_response_code(405);
echo json_encode(["success" => false, "message" => "Method Not Allowed"], JSON_UNESCAPED_UNICODE);
exit;*/

?>