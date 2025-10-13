import MessageRequest from './requestClass.js';

document.addEventListener('DOMContentLoaded', async function () {
    const name = document.getElementById('ad');
    const form = document.getElementById('form');
    const surname = document.getElementById('soyad');
    const imessage = document.getElementById('inputNotlar');
    const idosyaNo = document.getElementById('inputDosyaNo');
    const itelefon = document.getElementById('inputTelefon');
    const select1 = document.getElementById('seçim1');
    const select2 = document.getElementById('seçim2');
    const apiLabel = document.getElementById('api-message');
    const button = document.getElementById('submit');
    select2.disabled=true;
    itelefon.addEventListener('input', function () {
        this.value = this.value.replace(/\D/g, '');
        if (!this.value.startsWith('05')) {
          this.value = '05';
        }
        if (this.value.length > 11) {
          this.value = this.value.slice(0, 11);
        }
     });

     idosyaNo.addEventListener('input', function () {
        if (this.value.length > 7) {
          this.value = this.value.slice(0, 7);
        }
     });
         
     let api = '';
    try {
        const response = await fetch('/apiAdresi.json');
        const apiConfig = await response.json();
        api = apiConfig.api;
        console.log('Apiye Bağlanıyor', api);
    } catch (e) {
        console.error('Failed to load apiAdresi.json', e);
        return;
    }
    

    let subtypeMap = {};
    try {
        const response = await fetch('/seçenekler.json');
        subtypeMap = await response.json();
        console.log('Loaded subtypeMap:', subtypeMap);
    } catch (e) {
        console.error('Failed to load subtypes.json', e);
        return;
    }
    Object.keys(subtypeMap).forEach(key => {
        const option = document.createElement('option');
        option.value = key;
        option.textContent = key.charAt(0).toUpperCase() + key.slice(1);
        select1.appendChild(option);
    });

    // Populate second dropdown
    window.updateForm = function (value) {
        console.log('updateForm called with:', value);
        const selection = subtypeMap[value];
        if (!selection) {
            console.warn('No options found for value:', value);
            return;
        }
        select2.querySelectorAll('.doomed-child').forEach(child => {
            select2.removeChild(child);
        });
        select2.innerHTML = '<option value="" disabled selected>Seçiniz</option>';
        selection.forEach(element => {
            const option = document.createElement('option');
            option.value = element.value;
            option.textContent = element.text;
            option.classList.add('doomed-child')
            select2.appendChild(option);
        });

        select2.disabled=false;
    };

    // Show relevant fields based on second selection
    window.makeFieldsVisible = function () {
        console.log("making fields visible")
        form.querySelectorAll('.giris').forEach(el => {
            console.log("making"+el+"hidden");
            el.classList.add('hidden')
            el.querySelectorAll('input, textarea').forEach(el=>{
                el.required =false;
            });
        });

        const selectionList = subtypeMap[select1.value];
        if (!selectionList) return;

        const selectedSubtype = selectionList.find(item => item.value === select2.value);
        if (!selectedSubtype) return;

        selectedSubtype.alanlar.forEach(el => {
            var element = document.getElementById(el);
            console.log("making"+el+"visible");
            element.classList.remove('hidden');
            element.querySelectorAll('.formEntry').forEach(x=>x.required = true);
        });
        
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
        button.disabled = true;
        fetch(api, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: request.convertToJSON()
        })
        .then(response => {
            if (!response.ok) {
                button.disabled=false;
                apiLabel.textContent="Bir hata oluştu:" + response.status;
                apiLabel.classList.remove('hidden')
                throw new Error('Network response was not ok ' + response.status);
            }
            return response.json();
        })
        .then(data => {
            button.disabled = true;
            alert("Şikayetiniz başarıyla gönderildi")
            window.location.href = 'http://hastane.kocaeli.edu.tr/#';

        })
        .catch(error => {
            button.disabled = false;
            console.error('There was a problem with the fetch operation:', error);
            apiLabel.textContent="Bir hata oluştu:" + error.message;
            apiLabel.classList.remove('hidden')
        });
    }

    window.addEventListener('submit', function(event) {
        event.preventDefault();
        button.disabled = true;
        const request = new MessageRequest(name.value, surname.value, imessage.value, idosyaNo.value,itelefon.value, select2.value);
        console.log(request.convertToJSON());
        sendBackendRequest(request);
    });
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