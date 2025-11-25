       // 1. HEADER (Menu Transparente -> Branco)
        const navElement = document.getElementById('mainNav');

        function checkScroll() {
            if (window.scrollY > 50) { 
                navElement.classList.add('shrink'); 
            } else {
                navElement.classList.remove('shrink'); 
            }
        }
        window.addEventListener('scroll', checkScroll);
        window.addEventListener('load', checkScroll);

        // 2. CARROSSEL (Configuração para DESLIZAR)
        var swiper = new Swiper(".myHeroSwiper", {
            spaceBetween: 0,
            loop: true,
            
            navigation: {
                nextEl: ".swiper-button-next",
                prevEl: ".swiper-button-prev",
            },
            pagination: {
                el: ".swiper-pagination",
                clickable: true,
            },
        });