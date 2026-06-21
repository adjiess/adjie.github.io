// Efek sederhana saat halaman dimuat
document.addEventListener('DOMContentLoaded', function () {
    console.log('🚀 Selamat datang di profil saya!');

    // Contoh interaksi: klik pada gambar profil
    const profilePic = document.querySelector('.profile-pic');
    if (profilePic) {
        profilePic.addEventListener('click', function () {
            alert('Halo! Terima kasih sudah berkunjung 👋');
        });
    }

    // Menambahkan efek hover pada link sosial media
    const socialLinks = document.querySelectorAll('.social-links a');
    socialLinks.forEach(link => {
        link.addEventListener('mouseenter', function () {
            this.style.color = '#764ba2';
        });
        link.addEventListener('mouseleave', function () {
            this.style.color = '#667eea';
        });
    });

    // Update tahun di footer otomatis
    const footer = document.querySelector('footer p');
    const currentYear = new Date().getFullYear();
    if (footer) {
        footer.innerHTML = footer.innerHTML.replace('2026', currentYear);
    }
});