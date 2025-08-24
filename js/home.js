document.addEventListener('DOMContentLoaded', function() {
    // Initialize AOS
    AOS.init({
        duration: 800,
        easing: 'ease-in-out',
        once: true,
        mirror: false
    });

    // Initialize Typed.js
    new Typed('.typed-text', {
        strings: ['Full Stack Developer', 'Python Developer', 'Java Developer'],
        typeSpeed: 50,
        backSpeed: 30,
        backDelay: 2000,
        loop: true
    });

    // Initialize Particles.js
    particlesJS('particles-js', {
        particles: {
            number: {
                value: 80,
                density: {
                    enable: true,
                    value_area: 800
                }
            },
            color: {
                value: getComputedStyle(document.documentElement)
                    .getPropertyValue('--accent-color')
                    .trim()
            },
            shape: {
                type: 'circle'
            },
            opacity: {
                value: 0.5,
                random: false
            },
            size: {
                value: 3,
                random: true
            },
            line_linked: {
                enable: true,
                distance: 150,
                color: getComputedStyle(document.documentElement)
                    .getPropertyValue('--accent-color')
                    .trim(),
                opacity: 0.4,
                width: 1
            },
            move: {
                enable: true,
                speed: 2,
                direction: 'none',
                random: false,
                straight: false,
                out_mode: 'out',
                bounce: false
            }
        },
        interactivity: {
            detect_on: 'canvas',
            events: {
                onhover: {
                    enable: true,
                    mode: 'grab'
                },
                onclick: {
                    enable: true,
                    mode: 'push'
                },
                resize: true
            },
            modes: {
                grab: {
                    distance: 140,
                    line_linked: {
                        opacity: 1
                    }
                },
                push: {
                    particles_nb: 4
                }
            }
        },
        retina_detect: true
    });

    // Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.padding = '0.5rem 0';
            navbar.style.background = `rgba(var(--bg-primary-rgb), 0.9)`;
        } else {
            navbar.style.padding = '1rem 0';
            navbar.style.background = `rgba(var(--bg-primary-rgb), 0.8)`;
        }
    });

    // Update particles color on theme change
    const themeToggle = document.getElementById('theme-toggle');
    themeToggle.addEventListener('click', () => {
        setTimeout(() => {
            const accentColor = getComputedStyle(document.documentElement)
                .getPropertyValue('--accent-color')
                .trim();
            
            pJSDom[0].pJS.particles.color.value = accentColor;
            pJSDom[0].pJS.particles.line_linked.color = accentColor;
            pJSDom[0].pJS.fn.particlesRefresh();
        }, 100);
    });

    // Remove loading screen
    window.addEventListener('load', () => {
        document.body.classList.remove('loading');
        document.querySelector('.loader-wrapper').style.display = 'none';
    });
});
