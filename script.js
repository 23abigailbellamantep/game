// 1. Fungsi untuk Toggle Menu Mobile
// Dipanggil oleh onclick="toggleMenu()" di menu-toggle
function toggleMenu() {
    const navMenu = document.getElementById('nav-menu');
    navMenu.classList.toggle('active');
}

// 2. Fungsi untuk Toggle Jawaban Q&A
// Dipanggil oleh onclick="toggleAnswer(this)" di setiap h3 FAQ
function toggleAnswer(element) {
    const parent = element.parentElement;
    parent.classList.toggle('active');
    
    // Ganti ikon panah (visual feedback)
    const icon = element.querySelector('i');
    if (parent.classList.contains('active')) {
        icon.classList.remove('fa-chevron-down');
        icon.classList.add('fa-chevron-up');
    } else {
        icon.classList.remove('fa-chevron-up');
        icon.classList.add('fa-chevron-down');
    }
}

// 3. Fungsi untuk Button Cart (Contoh Sederhana)
// Dipanggil oleh onclick="toggleCart()" di Cart button
function toggleCart() {
    // Anda bisa mengganti ini dengan fungsi untuk menampilkan modal/sidebar keranjang
    alert("Keranjang Belanja dibuka! Saat ini berisi 0 item.");
}