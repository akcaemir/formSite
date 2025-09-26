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
    }
});