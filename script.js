  // Mobile Menu Toggle
        const hamburger = document.getElementById('hamburger');
        const navMenu = document.getElementById('nav-menu');
        const menuIcon = hamburger.querySelector('i');

        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            menuIcon.classList.replace('fa-bars', 'fa-times');
            if(!navMenu.classList.contains('active')) menuIcon.classList.replace('fa-times', 'fa-bars');
        });

        // Mobile Dropdown Toggle
        const servicesLink = document.getElementById('services-link');
        const servicesDropdown = document.getElementById('services-dropdown');

        servicesLink.addEventListener('click', (e) => {
            if (window.innerWidth <= 768) {
                e.preventDefault();
                servicesDropdown.classList.toggle('show');
                const icon = servicesLink.querySelector('i');
                icon.style.transform = servicesDropdown.classList.contains('show') ? 'rotate(180deg)' : 'rotate(0deg)';
            }
        });