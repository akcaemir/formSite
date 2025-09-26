<?php

$resultMsg = '';
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $tckno = $_POST['tckno'] ?? '';
    $ad = $_POST['ad'] ?? '';
    $soyad = $_POST['soyad'] ?? '';
    $dogum_yili = $_POST['dogum_yili'] ?? '';

    $client = new SoapClient('https://tckimlik.nvi.gov.tr/Service/KPSPublic.asmx?WSDL');
    try {
        $result = $client->TCKimlikNoDogrula([
            'TCKimlikNo' => $tckno,
            'Ad' => mb_strtoupper($ad, 'UTF-8'),
            'Soyad' => mb_strtoupper($soyad, 'UTF-8'),
            'DogumYili' => intval($dogum_yili)
        ]);
        if ($result->TCKimlikNoDogrulaResult) {
            $resultMsg = '<div style="color:green;font-weight:bold;">TC Kimlik No doğrulandı.</div>';
        } else {
            $resultMsg = '<div style="color:red;font-weight:bold;">TC Kimlik No doğrulanamadı.</div>';
        }
    } catch (Exception $e) {
        $resultMsg = 'Hata: '.htmlspecialchars($e->getMessage()).'<br>Lütfen bilgilerinizi kontrol edip tekrar deneyiniz.';
    }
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
        <input type="text" name="tckno" required><br><br>
        <label>Ad:</label>
        <input type="text" name="ad" required><br><br>
        <label>Soyad:</label>
        <input type="text" name="soyad" required><br><br>
        <label>Doğum Yılı:</label>
        <input type="number" name="dogum_yili" required><br><br>
        <button type="submit">Doğrula</button>
    </form>
    <div>
        <?php echo $resultMsg; ?>
    </div>
</body>
</html>