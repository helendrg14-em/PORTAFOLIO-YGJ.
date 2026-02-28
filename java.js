
document.addEventListener('DOMContentLoaded', function() {
    AOS.init({ 
        duration: 1000, 
        once: true 
    });
});


window.addEventListener('scroll', function() {
    const nav = document.getElementById('navbar');
    if (window.scrollY > 50) {
        nav.classList.add('shadow-lg', 'py-2');
        nav.classList.remove('py-4');
    } else {
        nav.classList.remove('shadow-lg', 'py-2');
        nav.classList.add('py-4');
    }
});

const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const btn = e.target.querySelector('button');
        const originalContent = btn.innerHTML;
        
        btn.innerHTML = '<i class="fas fa-spinner animate-spin"></i> Enviando...';
        btn.disabled = true;

        setTimeout(() => {
            alert('Mensaje enviado con éxito. Yenny se pondrá en contacto pronto.');
            btn.innerHTML = originalContent;
            btn.disabled = false;
            this.reset();
        }, 2000);
    });
}


function toggleMenu() {
    const menu = document.getElementById('mobile-menu');
    menu.classList.toggle('hidden');
   
    document.body.classList.toggle('overflow-hidden');
}