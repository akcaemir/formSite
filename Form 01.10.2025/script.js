document.addEventListener('DOMContentLoaded', function () {
    const name = document.getElementById('ad');
    const surname = document.getElementById('soyad');
    const email = document.getElementById('email');
    const message = document.getElementById('sikayet');
    




    window.kaydet = function(event) {
        if (event) {
            event.preventDefault();
        }
        if (!name.value || !surname.value || !email || !message) {
            alert('Lütfen tüm alanları doldurun.');
            return false;
        }
        var request = new messageRequest(name.value, surname.value, email, message);
        console.log(messageRequest.convertToJSON());
    }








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


}
);
