const openBtn = document.getElementById("openPopupBtn");
const closeBtn = document.getElementById("closePopupBtn");
const popup = document.getElementById("popup");
const expHtml = document.getElementById("explanation");
const optionButtons = document.querySelectorAll(".option-btn");
const navigationButtons = document.querySelectorAll(".navigation");

// Store current state
let currentCategory = "defaultMessage";
let currentPageIndex = 0;

const contents = {
    onlineRandevu: {
        0: `
        <div class="selected-message" value="onlinePages">
            <div class="appImageDiv flexC">
                <img src="./img/onlineRandevuGiriş.png">
                <h4>TC kimlik numaranız ve doğum tarihinizi kullanarak poliklinik veya öğretim üyelerine randevunuzu alabilir ve kontrol edebilirsiniz</h4>
            </div>

            <h3>Online Randevu</h3>

            <div class="message-footer">
                <p>Aşağıdaki butona basınız</p>
                <a class="linkButton" href="https://onlinerandevu.kocaeli.edu.tr:20508/nucleus-hastaportal-randevu/public/main?user=PUBLIC" target="_blank">
                    <img src="img/online.svg" alt="Online">
                </a>
            </div>
        </div>
        `,
        1: `
        <div class="selected-message" value="onlinePages">
            <div class="appImageDiv flexC">
                <img src="./img/onlineRandevu.png">
                <h4>Online randevunuzu poliklinik veya doktor aratarak yapabilirsiniz</h4>
            </div>

            <h3>Online Randevu</h3>

            <div class="message-footer">
                <p>Aşağıdaki butona basınız</p>
                <a class="linkButton" href="https://onlinerandevu.kocaeli.edu.tr:20508/nucleus-hastaportal-randevu/public/main?user=PUBLIC" target="_blank">
                    <img src="img/online.svg" alt="Online">
                </a>
            </div>
        </div>
        `
    },
    whatsappRandevu: {
        0: `
        <div class="selected-message" value="whatsappPages">
            <h3>Whatsapp Randevu</h3>
            <div class="message-footer">
                <p>Whatsapp üzerinden randevu almak için aşağıdaki butona tıklayın veya <a href="tel:902623037500">0262 303 7500</a> numarasına Whatsapptan ulaşın</p>
                <a class="linkButton" href="https://wa.me/902623037500" target="_blank">
                    <img src="img/whatsapp.svg" alt="Whatsapp">
                </a>
            </div>
        </div>
        `,
        1: `
        <div class="selected-message" value="whatsappPages">
            <h3>Whatsapp Randevu (Ekstra Bilgi)</h3>
            <div class="message-footer">
                <p>Whatsapp üzerinden randevu almak için aşağıdaki butona tıklayın veya <a href="tel:902623037500">0262 303 7500</a> numarasına Whatsapptan ulaşın</p>
                <a class="linkButton" href="https://wa.me/902623037500" target="_blank">
                    <img src="img/whatsapp.svg" alt="Whatsapp">
                </a>
            </div>
        </div>
        `
    },
    telefonRandevu: {
        0: `
        <div class="selected-message" value="telefonRandevu">
            <h1>Poliklinik veya özel randevularınızı telefondan tuşlama sistemi üzerinden alabilirsiniz</h1>
            <h3>Telefon Randevu</h3>
            <div class="message-footer">
                <p>Bizi arayın ve randevunuzu ayırtın: <a href="tel:902623037500">0262 303 7500</a></p>
                <a class="linkButton" href="tel:902623037500">
                    <img src="img/phone.svg" alt="Telefon">
                </a>
            </div>
        </div>
        `
    },
    defaultMessage: {
        0: `
        <div class="selected-message" value="defaultMessage">
            <h4 class="default-page-info">Websitesini kullanarak randevunuzu bilgisayar veya telefonunuzda alabilir ve kontrol edebilirsiniz</h4>
            <h4 class="default-page-info">Whatsapp numaramız üzerinden otomatik sistem ile randevu işleminizi hızlıca tamamlayabilirsiniz</h4>
            <h4 class="default-page-info">Telefondan tuşlama sistemini kullanarak bütün randevularınızı hızlıca alabilirsiniz</h4>
            <h4 class="default-page-info">Mobil uygulamamızı kullanarak randevunuzu alabilir, sonuçlarınızı öğrenebilir, yakın eczaneleri görüntüleyebilirsiniz</h4>
        </div>
        `,
        1: `
        <div class="selected-message" value="defaultMessage">
            <h3>Alacağınız randevular için kimlik numaranızı ibraz eden kimlik kartınızı bulundurmanız zorunludur</h3>
            <img src="./img/kimlik.png" alt="Kimlik">
            <h3>Hastaneye geldiğinizde kiosk makinelerinden TC kimlik numaranızı girerek veya kimliğinizin arka yüzündeki barkodu okutarak geldiğinizi bildirebilirsiniz.</h3>
            <h2>Randevu aldığınız polikliniğe göre gelmeden önce yapmanız gerekenlere dikkat ediniz.</h2>
        </div>
        `
    },
    mobilUygulama: {
        0: `
        <div class="selected-message" value="mobilUygulama">
            <div class="appImageDiv flexC">
                <img id="appStoreImg" src="./img/appstore.png" alt="App Store">
                <h3>Uygulamadan randevu alma, sonuç ve rapor sorgulama işlemlerinizi de kolaylıkla yapabilirsiniz</h3>
            </div>
            <div class="message-footer">
                <h3>Aşağıdaki düğmeye basarak yada Google PlayStore'da uygulamamızı aratarak uygulamadan randevunuzu alabilirsiniz.</h3>
                <a class="linkButton" href="https://play.google.com/store/search?q=kocaeli+%C3%BCniversitesi+hastanesi&c=apps&hl=tr" target="_blank">
                    <img src="img/mobil.svg" alt="Mobil">
                </a>
            </div>
        </div>
        `,
        1: `
        <div class="selected-message" value="mobilUygulama">
            <div class="appImageDiv flexC" style="height:50%">
                <img id="appStoreImg" src="./img/app.png" alt="App">
                <h3>Mobilden ayrıca yakın eczaneleri görüntüleyebilir, doktrolarımız ve hastanemiz hakkında bilgi alabilirsiniz</h3>
            </div>
            <div class="message-footer">
                <h3>Aşağıdaki düğmeye basarak yada Google PlayStore'da uygulamamızı aratarak uygulamadan randevunuzu alabilirsiniz.</h3>
                <a class="linkButton" href="https://play.google.com/store/search?q=kocaeli+%C3%BCniversitesi+hastanesi&c=apps&hl=tr" target="_blank">
                    <img src="img/mobil.svg" alt="Mobil">
                </a>
            </div>
        </div>
        `
    }
};


openBtn.addEventListener("click", () => {
    popup.classList.remove("hidden");
    currentCategory = "defaultMessage";
    currentPageIndex = 0;
    renderContent();
});

closeBtn.addEventListener("click", () => {
    popup.classList.add("hidden");
    expHtml.innerHTML = "";  // Clear content on close
});

optionButtons.forEach(button => {
    button.addEventListener("click", () => {
        const selection = button.getAttribute("value");

        // If the user clicks the same button twice, reset to defaultMessage
        if (currentCategory === selection) {
            currentCategory = "defaultMessage";
        } else {
            currentCategory = selection;
        }

        currentPageIndex = 0;  // reset to first page
        renderContent();
    });
});

navigationButtons.forEach(button => {
    button.addEventListener("click", () => {
        const direction = button.getAttribute("data-direction"); // "next" or "prev"

        const pages = contents[currentCategory];
        if (!pages) return; // no pages for current category

        const pageKeys = Object.keys(pages).map(Number).sort((a,b) => a-b);
        let currentIndex = pageKeys.indexOf(currentPageIndex);

        if (direction === "next") {
            if (currentIndex < pageKeys.length - 1) {
                currentPageIndex = pageKeys[currentIndex + 1];
                renderContent();
            }
        } else if (direction === "prev") {
            if (currentIndex > 0) {
                currentPageIndex = pageKeys[currentIndex - 1];
                renderContent();
            }
        }
    });
});

function renderContent() {
    const pages = contents[currentCategory];
    if (pages && pages[currentPageIndex]) {
        expHtml.innerHTML = pages[currentPageIndex];
    } else {
        expHtml.innerHTML = "<p>Seçim bulunamadı.</p>";
    }
}
