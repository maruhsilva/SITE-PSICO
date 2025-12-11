// Inicializar a biblioteca de Animações (AOS)
AOS.init({
    once: true,
    offset: 100
});

// Seleção de elementos
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
const header = document.querySelector('header');

// 1. Abrir/Fechar menu ao clicar no hambúrguer
hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// 2. Fechar o menu ao clicar em um link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// 3. NOVO: Fechar o menu ao clicar FORA dele
document.addEventListener('click', (event) => {
    // Verifica se o menu está aberto
    const isMenuOpen = navLinks.classList.contains('active');
    
    // Verifica se o clique foi dentro do menu
    const isClickInsideMenu = navLinks.contains(event.target);
    
    // Verifica se o clique foi no botão hambúrguer
    const isClickOnHamburger = hamburger.contains(event.target);

    // Se estiver aberto, e o clique NÃO for no menu E NEM no botão... fecha.
    if (isMenuOpen && !isClickInsideMenu && !isClickOnHamburger) {
        navLinks.classList.remove('active');
    }
});

// Efeito de Scroll na Navbar (Sombra ao rolar)
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.style.boxShadow = "0 2px 10px rgba(0,0,0,0.1)";
    } else {
        header.style.boxShadow = "none";
    }
});