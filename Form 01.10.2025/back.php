<?php





/*

-----------------Eski KPS Public kodu---------------------

header('Access-Control-Allow-Origin: http://127.0.0.1:5500');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
header('Access-Control-Allow-Credentials: true');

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