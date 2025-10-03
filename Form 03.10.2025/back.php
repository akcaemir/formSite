<?php
require 'vendor/autoload.php';

use PhpOffice\PhpSpreadsheet\IOFactory;
use PhpOffice\PhpSpreadsheet\Spreadsheet;
use PhpOffice\PhpSpreadsheet\Writer\Xlsx;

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
$xlsx_path = $ini['xlsx_path'] ?? null;

// --- Validate file path ---

// --- Only handle POST requests ---
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    header('Content-Type: application/json');

    $data = json_decode(file_get_contents('php://input'), true);

    $name = $data['name'] ?? '';
    $email = $data['email'] ?? '';
    $surname = $data['surname'] ?? '';
    $dosyaNo = $data['dosyaNo'] ?? '';
    $message = $data['message'] ?? '';
    $created_at = date('Y-m-d H:i:s')??'';
    $updated_at = date('Y-m-d H:i:s')??'';
    $tur = $data['tur'] ?? '';
    $id= uniqid();

    // --- Validate required fields ---
    if (empty($name) || empty($email) || empty($surname)) {
        echo json_encode([
            'success' => false,
            'message' => 'Lütfen tüm zorunlu alanları doldurun.'
        ]);
        exit;
    }
    /*if (!file_exists($xlsx_path)) {
        echo "File does not exist: $xlsx_path";
        exit;
    }*/
    // --- Write data to Excel ---
    try {
        if (file_exists('şikayetler.xlsx')) {
            $spreadsheet = IOFactory::load('şikayetler.xlsx');
            $sheet = $spreadsheet->getActiveSheet();
        } else {
            $spreadsheet = new Spreadsheet();
            $sheet = $spreadsheet->getActiveSheet();
            // --- Set header row ---
            $sheet->setCellValue('A1', 'Name');
            $sheet->setCellValue('B1', 'Surname');
            $sheet->setCellValue('C1', 'Email');
            $sheet->setCellValue('D1', 'Tür');
            $sheet->setCellValue('E1', 'Dosya No');
            $sheet->setCellValue('F1', 'Message');
            $sheet->setCellValue('G1', 'created_at');
            $sheet->setCellValue('H1', 'updated_at');
            
            $writer = new Xlsx($spreadsheet);
            $writer->save('şikayetler.xlsx');
        }

        $nextRow = bosHucreDöndür($sheet);

        $sheet->setCellValue('A' . $nextRow, $name);
        $sheet->setCellValue('B' . $nextRow, $surname);
        $sheet->setCellValue('C' . $nextRow, $email);
        $sheet->setCellValue('E' . $nextRow, $dosyaNo);
        $sheet->setCellValue('F' . $nextRow, $message);
        $sheet->setCellValue('G' . $nextRow, $created_at);
        $sheet->setCellValue('H' . $nextRow, $updated_at);
    } catch (Exception $e) {
        echo ''. $e->getMessage() .'';
        exit;
    }
        // --- Save the spreadsheet ---
        $writer = new Xlsx($spreadsheet);
        $writer->save('şikayetler.xlsx');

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