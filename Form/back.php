<?php

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    header('Content-Type: application/json');
    $tckno = $_POST['tckno'] ?? '';
    $ad = $_POST['ad'] ?? '';
    $soyad = $_POST['soyad'] ?? '';
    $dogum_yili = $_POST['dogum_yili'] ?? '';
    $response = ["success" => false, "message" => ""];

    // Validate TCKimlikNo: must be 11 digits, all numeric
    if (!preg_match('/^[1-9][0-9]{10}$/', $tckno)) {
        $response["message"] = "TC Kimlik No geçersiz. 11 haneli bir sayı giriniz.";
    } else {
        try {
            $client = new SoapClient('https://tckimlik.nvi.gov.tr/Service/KPSPublic.asmx?WSDL');
            $params = [
                'TCKimlikNo' => (int)intval($tckno),
                'Ad' => $ad,
                'Soyad' => $soyad,
                'DogumYili' => (int)intval($dogum_yili)
            ];
            $result = $client->TCKimlikNoDogrula($params);
            if ($result->TCKimlikNoDogrulaResult) {
                $response["success"] = true;
                $response["message"] = "TC Kimlik No doğrulandı.";
            } else {
                $response["success"] = false;
                $response["message"] = "TC Kimlik No doğrulanamadı.";
            }
        } catch (Exception $e) {
            $response["message"] = "Hata: ".htmlspecialchars($e->getMessage())." Lütfen bilgilerinizi kontrol edip tekrar deneyiniz.";
        }
    }
    echo json_encode($response);
    return;
}

if (isset($_SESSION['resultMsg'])) {
    $resultMsg = $_SESSION['resultMsg'];
    unset($_SESSION['resultMsg']);
}
?>
<!DOCTYPE html>
<html lang="tr">
<head>
    <meta charset="UTF-8">
    <title>TC Kimlik No Doğrulama</title>
</head>
<body>
    <h2>TC Kimlik No Doğrulama Formu</h2>
    <form method="post">
        <label>TC Kimlik No:</label>
        <input type="number" name="tckno" required><br><br>
        <label>Ad:</label>
        <input type="text" name="ad" required><br><br>
        <label>Soyad:</label>
        <input type="text" name="soyad" required><br><br>
        <label>Doğum Yılı:</label>
        <input type="number" name="dogum_yili" required><br><br>
        <button type="submit">Doğrula</button>
    </form>
</body>
</html>