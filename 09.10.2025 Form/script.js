import MessageRequest from './requestClass.js';

document.addEventListener('DOMContentLoaded', function () {
    const name = document.getElementById('ad');
    const form = document.getElementById('form');
    const surname = document.getElementById('soyad');
    const nameSurname = document.getElementById('adSoyad');
    const email = document.getElementById('email');
    const message = document.getElementById('notlar');
    const dosyaNo = document.getElementById('dosyaNo');
    const telefon = document.getElementById('telefon');
    const select1 = document.getElementById('seçim1');
    const select2 = document.getElementById('seçim2');

    const subtypeMap = {
        enabız: [
            { value: 'tetkik', text: 'Tetkik sonucum düşmedi', alanlar: [dosyaNo, nameSurname, telefon] },
            { value: 'rapor', text: 'Raporum çıkmadı', alanlar: [dosyaNo, nameSurname, telefon] },
            { value: 'reçete', text: 'Renkli Reçete', alanlar: [dosyaNo, nameSurname, telefon] }
        ],
        genel: [
            { value: 'kiosk', text: 'Kiosk çalışmıyordu', alanlar: [nameSurname, telefon, message] },
            { value: 'randevu', text: 'Online randevu Alamadım', alanlar: [nameSurname, telefon, message] },
            { value: 'ekran', text: 'Bilgi ekranı hatalı/çalışmıyor', alanlar: [nameSurname, telefon, message] }
        ],
        diğer: [
            { value: 'bilgi', text: 'Bilgi Talebi', alanlar: [nameSurname, message] },
            { value: 'diğer', text: 'Diğer', alanlar: [nameSurname, message] }
        ]
    };

    // Populate second dropdown
    window.updateForm = function (value) {
        console.log('updateForm called with:', value);
        const selection = subtypeMap[value];
        if (!selection) {
            console.warn('No options found for value:', value);
            return;
        }
        select2.innerHTML = '<option value="" disabled selected>Seçiniz</option>';
        selection.forEach(element => {
            const option = document.createElement('option');
            option.value = element.value;
            option.textContent = element.text;
            select2.appendChild(option);
        });

        // Reset visibility
        form.querySelectorAll('.giris').forEach(el => el.classList.add('hidden'));
    };

    // Show relevant fields based on second selection
    window.makeFieldsVisible = function () {
        console.log("making fields visible")
        form.querySelectorAll('.giris').forEach(el => el.classList.add('hidden'));

        const selectionList = subtypeMap[select1.value];
        if (!selectionList) return;

        const selectedSubtype = selectionList.find(item => item.value === select2.value);
        if (!selectedSubtype) return;

        selectedSubtype.alanlar.forEach(el => el.classList.remove('hidden'));
    };

    // Add event listeners
    select1.addEventListener('change', function () {
        updateForm(this.value);
    });

    select2.addEventListener('change', function(){
        console.log("second selection")
        makeFieldsVisible();
        
    });
















    //<------------------------------------BackendRequestleri------------------------------>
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
});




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