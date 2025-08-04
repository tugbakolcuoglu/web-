// 1. Sayfa yüklendiğinde kullanıcıya hoş geldin mesajı göster
window.onload = function() {
    console.log("Sayfa yüklendi! Nova Arsa'ya hoş geldiniz.");
};

// 2. "Bilgi Al" butonuna tıklanınca uyarı mesajı göster
function bilgiAl() {
    alert('Detaylı bilgi için bizimle iletişime geçin!');
}

// 3. İletişim formu gönderildiğinde teşekkür mesajı göster ve formu sıfırla
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault(); // Formun sayfayı yenilemesini engeller
    alert('Mesajınız başarıyla gönderildi! Teşekkür ederiz.');
    this.reset(); // Formu temizler
});

// 4. Menüdeki linklere tıklayınca tıklanan kısmın adını console'a yaz
document.querySelectorAll('nav a').forEach(function(link) {
    link.addEventListener('click', function() {
        console.log('${this.textContent} bölümüne gidiliyor.');
    });
});

// 5. Scroll (aşağı kaydırma) yapıldığında kullanıcıyı bilgilendir
window.addEventListener('scroll', function() {
    console.log('Sayfada aşağı kaydırıldı.');
});

// 6. Sayfa 500px aşağı kayınca header rengini değiştir
window.addEventListener('scroll', function() {
    if (window.scrollY > 500) {
        document.querySelector('header').style.backgroundColor = '#555';
    } else {
        document.querySelector('header').style.backgroundColor = '#333';
    }
});

// 7. "Nova Garden" projesine tıklayınca detay göster
document.querySelectorAll('.project').forEach(function(project) {
    project.addEventListener('click', function() {
        alert(`${this.querySelector('h3').textContent} projesine tıkladınız!`);
    });
});

// 8. Formda e-posta kutusuna yanlış veri girilirse uyarı ver
document.getElementById('email').addEventListener('invalid', function() {
    alert('Lütfen geçerli bir e-posta adresi giriniz.');
});

// 9. Kullanıcı mesaj yazarken karakter sayısını takip et (örnek 200 karakter limiti)
document.getElementById('message').addEventListener('input', function() {
    let kalan = 200 - this.value.length;
    console.log('Kalan karakter: ${kalan}');
});

// 10. Fare imleci hero bölümüne geldiğinde görsel efekt ver (hover efekti)
document.getElementById('hero').addEventListener('mouseover', function() {
    this.style.opacity = '0.9';
});
document.getElementById('hero').addEventListener('mouseout', function() {
    this.style.opacity = '1';
});