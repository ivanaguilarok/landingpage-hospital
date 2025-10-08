/**
 * =====================================
 * SCRIPT.JS - Funcionalidad Base
 * HOSPITAL DRA. MARÍA JULIANA BECKER
 * =====================================
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Funcionalidad de Navegación Móvil (Menú Hamburguesa)
    const burgerMenu = document.getElementById('burger-menu');
    const navMenu = document.getElementById('nav');
    const navLinks = document.querySelectorAll('#nav a[href^="#"]');

    const toggleMenu = () => {
        navMenu.classList.toggle('active');
        if (navMenu.classList.contains('active')) {
            burgerMenu.innerHTML = '&#10005;'; // Símbolo X
        } else {
            burgerMenu.innerHTML = '&#9776;'; // Símbolo hamburguesa
        }
    };

    burgerMenu.addEventListener('click', toggleMenu);

    // Opcional: Cerrar el menú al hacer clic en un enlace
    document.querySelectorAll('#nav a').forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('active')) {
                toggleMenu();
            }
        });
    });

    // 2. Efecto Smooth Scroll para enlaces internos
    const scrollToSection = (event) => {
        event.preventDefault();
        const targetId = event.currentTarget.getAttribute('href');
        if(targetId === '#') return;

        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - header.offsetHeight,
                behavior: 'smooth'
            });
        }
        if(navMenu.classList.contains('active')) {
            toggleMenu();
        }
    };

    navLinks.forEach(link => {
        link.addEventListener('click', scrollToSection);
    });

    // 3. Efecto Scroll en Header (Fijar y reducir el tamaño)
    const header = document.getElementById('header');
    const SCROLL_THRESHOLD = 50; // Umbral de scroll en pixeles

    // Añade o quita la clase 'scrolled' al header.
    const handleScroll = () => {
        if (window.scrollY > SCROLL_THRESHOLD) {
            if (!header.classList.contains('scrolled')) {
                header.classList.add('scrolled');
            }
        } else {
            if (header.classList.contains('scrolled')) {
                header.classList.remove('scrolled');
            }
        }
    };

    // Agregar el listener de scroll
    window.addEventListener('scroll', handleScroll);

    // Llamar la función al inicio
    handleScroll();
});