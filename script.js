document.addEventListener('DOMContentLoaded', function() {
    // Inicializar AOS (Animate On Scroll)
    AOS.init({
        duration: 1000,
        easing: 'ease-in-out',
        once: true,
        mirror: false
    });

    // Mudança de estilo da Navbar ao rolar a página
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.classList.add('shadow-sm');
            navbar.style.padding = '0.5rem 0';
        } else {
            navbar.style.padding = '1rem 0';
        }
    });

    // Fechar menu mobile ao clicar em um link
    const navLinks = document.querySelectorAll('.nav-link');
    const menuToggle = document.getElementById('navbarNav');
    const bsCollapse = new bootstrap.Collapse(menuToggle, {toggle:false});
    
    navLinks.forEach((l) => {
        l.addEventListener('click', () => {
            if (window.innerWidth < 992) {
                bsCollapse.hide();
            }
        });
    });

    // Sistema de Agendamento via WhatsApp
    const whatsappForm = document.getElementById('whatsappForm');
    
    if (whatsappForm) {
        whatsappForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Coletar dados do formulário
            const nome = document.getElementById('nome').value;
            const servico = document.getElementById('servico').value;
            const data = document.getElementById('data').value;
            const hora = document.getElementById('hora').value;
            
            // Formatar data (YYYY-MM-DD para DD/MM/YYYY)
            const dataFormatada = data.split('-').reverse().join('/');
            
            // Criar a mensagem
            const mensagem = `Olá, gostaria de agendar um horário para ${servico} no dia ${dataFormatada} às ${hora}. Meu nome é ${nome}.`;
            
            // Codificar a mensagem para URL
            const mensagemEncoded = encodeURIComponent(mensagem);
            
            // Número do WhatsApp (exemplo)
            const numeroTelefone = '5511999998888';
            
            // Criar link do WhatsApp
            const whatsappLink = `https://wa.me/${numeroTelefone}?text=${mensagemEncoded}`;
            
            // Abrir em uma nova aba
            window.open(whatsappLink, '_blank');
        });
    }

    // Suavizar rolagem para links internos
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
});
