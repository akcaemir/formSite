import MessageRequest from './requestClass.js';

document.addEventListener('DOMContentLoaded', function () {
    const name = document.getElementById('ad');
    const surname = document.getElementById('soyad');
    const email = document.getElementById('email');
    const message = document.getElementById('sikayet');
    const dosyaNo = document.getElementById('dosyaNo');
    const tur =  document.getElementById('tur');
    const telefon = document.getElementById('telefon');

    function sendBackendRequest(request) {
        if (!name.value || !surname.value || !email.value || !message.value || (tur.value === '1' && !dosyaNo.value) || !telefon.value) {
            return;
        }
        fetch('http://localhost:8000/back.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: request.convertToJSON()
        })
        .then(response => {
            if (!response.ok) {
                throw new Error('Network response was not ok ' + response.status);
            }
            return response.json();
        })
        .then(data => {
            alert(data.message);
        })
        .catch(error => {
            console.error('There was a problem with the fetch operation:', error);
            alert('Bir hata oluştu: ' + error.message);
        });
    }

    window.kaydet = function(event) {
        if (event) {
            event.preventDefault();
        }
        if (!name.value || !surname.value || !email.value || !message.value) {
            alert('Lütfen tüm alanları doldurun.');
            return false;
        }
        const request = new MessageRequest(name.value, surname.value, email.value, message.value, dosyaNo.value);
        console.log(request.convertToJSON());
        sendBackendRequest(request);
    };

    window.updateForm = function(tur) {
        if (tur.value === '0') {
            console.log('E-Nabız Şikayet seçildi');
            dosyaNo.style.display = 'block';
            dosyaNo.required = true;
        } else {
            console.log('Genel Şikayet seçildi');
            dosyaNo.style.display = 'none';
            dosyaNo.required = false;
        }
    };
});

const turEnum = new Array();
turEnum = ['Genel Şikayet', 'E-Nabız Şikayet'];






    /*window.gonder = function(event) {
        if (event) {
            event.preventDefault();
        }

        if (!name.value || !surname.value || !email.value || !tckno.value || !message.value || !dogum_yili.value) {
            alert('Lütfen tüm alanları doldurun.');
            return false;
        }
        if (tckno.value.length !== 11 || isNaN(tckno.value)) {
            alert('Lütfen geçerli bir T.C. Kimlik Numarası girin.');
            return false;
        }

        const formData = new FormData();
        formData.append('tckno', String(tckno.value));
        formData.append('ad', name.value);
        formData.append('soyad', surname.value);
        formData.append('dogum_yili', dogum_yili.value);

        console.log('Fetching to port 8000...');
        fetch('http://localhost:8000/back.php', {
            method: 'POST',
            body: formData
        })
        .then(response => {
            console.log('Status:', response.status);
            console.log('URL:', response.url);
            
            return response.text().then(text => {
                console.log('Response:', text);
                
                if (!response.ok) {
                    throw new Error(`HTTP ${response.status}: ${text.substring(0, 200)}`);
                }
                return text;
            });
        })
        .then(text => {
            try {
                const data = JSON.parse(text);
                alert(data.message);
                
                if (data.success) {
                    form.reset();
                }
            } catch (e) {
                console.error('Parse error:', e);
                alert('Sunucudan beklenmeyen bir cevap alındı.');
            }
        })
        .catch(error => {
            console.error('Fetch error:', error);
            alert('Bir hata oluştu: ' + error.message);
        });

        return false;
    }*/
