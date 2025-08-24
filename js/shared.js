document.addEventListener('DOMContentLoaded', function() {
    // Mouse trail effect
    const createMouseTrail = () => {
        const trail = document.createElement('div');
        trail.className = 'mouse-trail';
        document.body.appendChild(trail);
        
        let trailX = 0;
        let trailY = 0;
        
        document.addEventListener('mousemove', (e) => {
            const { clientX, clientY } = e;
            
            // Update trail position with smooth animation
            trailX = clientX;
            trailY = clientY;
            
            trail.style.transform = `translate(${clientX - 10}px, ${clientY - 10}px)`;
            trail.style.opacity = '0.6';
            
            // Hide trail when mouse stops moving
            clearTimeout(trail.timeout);
            trail.timeout = setTimeout(() => {
                trail.style.opacity = '0';
            }, 100);
        });
    };

    // Interactive hover effect for elements
    const addHoverInteraction = () => {
        const elements = document.querySelectorAll('.hover-glow');
        
        elements.forEach(element => {
            element.addEventListener('mousemove', (e) => {
                const rect = element.getBoundingClientRect();
                const x = ((e.clientX - rect.left) / rect.width) * 100;
                const y = ((e.clientY - rect.top) / rect.height) * 100;
                
                element.style.setProperty('--mouse-x', `${x}%`);
                element.style.setProperty('--mouse-y', `${y}%`);
            });
        });
    };

    // Profile image interaction
    const addProfileInteraction = () => {
        const profile = document.querySelector('.profile-circle');
        if (!profile) return;

        profile.addEventListener('mousemove', (e) => {
            const rect = profile.getBoundingClientRect();
            const x = ((e.clientX - rect.left) / rect.width) * 100;
            const y = ((e.clientY - rect.top) / rect.height) * 100;
            
            profile.style.setProperty('--mouse-x', `${x}%`);
            profile.style.setProperty('--mouse-y', `${y}%`);
        });
    };

    // Initialize effects
    createMouseTrail();
    addHoverInteraction();
    addProfileInteraction();

    // Remove side navigation and keep only horizontal navbar
    const sideNav = document.querySelector('.side-nav');
    if (sideNav) {
        sideNav.remove();
    }

    // Add hover glow effect to cards and interactive elements
    document.querySelectorAll('.card, .btn, .nav-link').forEach(element => {
        element.classList.add('hover-glow');
    });

    // Make navbar background more transparent on scroll
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(var(--bg-primary-rgb), 0.9)';
            navbar.style.backdropFilter = 'blur(15px)';
        } else {
            navbar.style.background = 'rgba(var(--bg-primary-rgb), 0.8)';
            navbar.style.backdropFilter = 'blur(10px)';
        }
    });

    // Add active state to current page in navbar
    const currentPage = window.location.pathname.split('/').pop().split('.')[0];
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        const linkPage = link.getAttribute('href').split('/').pop().split('.')[0];
        if (currentPage === linkPage || (currentPage === '' && linkPage === 'index')) {
            link.classList.add('active');
        }
    });
});
