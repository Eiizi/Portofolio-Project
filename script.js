// --- Fungsi untuk Sistem Tab di Bagian "About Me" ---

var tablinks = document.getElementsByClassName("tab-links");
var tabcontents = document.getElementsByClassName("tab-contents");

function opentab(tabname) {
    // Menghapus class 'active' dari semua link dan konten
    for (tablink of tablinks) {
        tablink.classList.remove("active-link");
    }
    for (tabcontent of tabcontents) {
        tabcontent.classList.remove("active-tab");
    }
    
    // Menambahkan class 'active' ke link dan konten yang di-klik
    event.currentTarget.classList.add("active-link");
    document.getElementById(tabname).classList.add("active-tab");
}

// --- Fungsi untuk Sistem Tab di Bagian "About Me" ---

var tablinks = document.getElementsByClassName("tab-links");
var tabcontents = document.getElementsByClassName("tab-contents");

function opentab(tabname) {
    for (tablink of tablinks) {
        tablink.classList.remove("active-link");
    }
    for (tabcontent of tabcontents) {
        tabcontent.classList.remove("active-tab");
    }
    event.currentTarget.classList.add("active-link");
    document.getElementById(tabname).classList.add("active-tab");
}


// --- Fungsi untuk Animasi Teks Mengetik di Hero Section ---

document.addEventListener("DOMContentLoaded", function() {
    // Anda bisa mengganti peran-peran ini sesuai keahlian Anda
    const roles = ["Web Developer", "UI/UX Designer", "Data Enthusiast"]; 
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const typingTextSpan = document.querySelector(".typing-text");
    const typingSpeed = 150;
    const erasingSpeed = 100;
    const newRoleDelay = 2000;

    function type() {
        const currentRole = roles[roleIndex];
        
        if (isDeleting) {
            // Proses menghapus
            typingTextSpan.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
            if (charIndex === 0) {
                isDeleting = false;
                roleIndex = (roleIndex + 1) % roles.length;
                setTimeout(type, 500);
            } else {
                setTimeout(type, erasingSpeed);
            }
        } else {
            // Proses mengetik
            typingTextSpan.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
            if (charIndex === currentRole.length) {
                isDeleting = true;
                setTimeout(type, newRoleDelay);
            } else {
                setTimeout(type, typingSpeed);
            }
        }
    }

    // Pastikan elemen ada sebelum menjalankan fungsi
    if (typingTextSpan) {
        type();
    }
});