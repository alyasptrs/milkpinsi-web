// Menunggu halaman selesai dimuat
document.addEventListener("DOMContentLoaded", function() {
    
    // --- LOGIKA CAROUSEL OTOMATIS ---
    let slideIndex = 0;
    const slides = document.getElementsByClassName("carousel-slide");
    
    function showSlides() {
        // Sembunyikan semua foto
        for (let i = 0; i < slides.length; i++) {
            slides[i].style.display = "none";  
        }
        
        // Pindah ke foto berikutnya
        slideIndex++;
        
        // Jika sudah di foto terakhir, kembali ke awal
        if (slideIndex > slides.length) {
            slideIndex = 1
        }    
        
        // Tampilkan foto saat ini
        slides[slideIndex - 1].style.display = "block";  
        
        // Ulangi fungsi ini setiap 3000ms (3 detik)
        setTimeout(showSlides, 3000); 
    }

    // Jalankan fungsi jika ada slide di halaman
    if (slides.length > 0) {
        showSlides();
    }

    // --- LOGIKA TOMBOL MUSIK ---
    const musicBtn = document.getElementById('music-btn');
    const song = document.getElementById('theme-song');
    let isPlaying = false; // Status awal mati

    musicBtn.addEventListener('click', function() {
        if (isPlaying) {
            // Jika sedang nyala, matikan
            song.pause();
            musicBtn.innerHTML = "♫ OFF";
            musicBtn.classList.remove("music-playing"); // Hapus efek hijau
            isPlaying = false;
        } else {
            // Jika mati, nyalakan
            song.play();
            musicBtn.innerHTML = "► ON";
            musicBtn.classList.add("music-playing"); // Tambah efek hijau
            isPlaying = true;
        }
    });
});