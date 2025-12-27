// Obtener todos los enlaces de navegación y las páginas
const navLinks = document.querySelectorAll('.nav-link');
const pages = document.querySelectorAll('.page');

// Agregar evento de click a cada enlace
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        
        // Remover clase active de todos los enlaces
        navLinks.forEach(l => l.classList.remove('active'));
        
        // Agregar clase active al enlace clickeado
        link.classList.add('active');
        
        // Obtener el ID de la página a mostrar
        const pageId = link.getAttribute('data-page');
        
        // Ocultar todas las páginas y mostrar la seleccionada
        pages.forEach(page => {
            page.classList.remove('active');
            if (page.id === pageId) {
                page.classList.add('active');
            }
        });

        // Scroll suave al inicio de la página
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
});