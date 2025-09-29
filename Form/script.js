document.addEventListener('DOMContentLoaded', function () {
    const form = document.getElementById('myForm'); // Use the actual form element from the DOM

    const name = document.getElementById('ad');
    const surname = document.getElementById('soyad');
    const email = document.getElementById('email');
    const tckno = document.getElementById('tckno');
    const message = document.getElementById('sikayet');
    const dogum_yılı = document.getElementById('doğum_yılı');

    gonder = function() {
        if (!name.value || !surname.value || !email.value || !tckno.value || !message.value || !dogum_yılı.value) {
            alert('Lütfen tüm alanları doldurun.');
            return;
        }
        if (tckno.value.length !== 11 || isNaN(tckno.value)) {
            alert('Lütfen geçerli bir T.C. Kimlik Numarası girin.');
            return;
        }

    // Prepare form data
    const formData = new FormData();
    formData.append('tckno', String(tckno.value)); // send as string (long)
    formData.append('ad', name.value);
    formData.append('soyad', surname.value);
    formData.append('dogum_yili', parseInt(dogum_yılı.value, 10)); // send as integer

        fetch('./back.php', {
            method: 'POST',
            body: formData
        })
        .then(response => {
            if (!response.ok) throw new Error('Network response was not ok');
            return response.text();
        })
        .then(text => {
            try {
                const data = JSON.parse(text);
                alert(data.message);
            } catch (e) {
                alert('Sunucudan beklenmeyen bir cevap alındı.');
            }
        })
        .catch(error => {
            alert('Bir hata oluştu: ' + error);
        });
    }
});