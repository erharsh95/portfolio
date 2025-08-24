document.addEventListener('DOMContentLoaded', function() {
    // Initialize AOS
    AOS.init({
        duration: 800,
        easing: 'ease-in-out',
        once: true
    });

    // Skill Cards Interaction
    const cards = document.querySelectorAll('.skill-card');
    
    cards.forEach(card => {
        // Initialize progress bars
        const progress = card.querySelector('.skill-progress');
        const percentage = progress.getAttribute('data-percentage');
        
        // Animate progress bar when in view
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    progress.style.width = percentage + '%';
                }
            });
        }, { threshold: 0.5 });
        
        observer.observe(card);

        // Card expansion
        card.addEventListener('click', () => {
            const currentlyExpanded = document.querySelector('.skill-card.expanded');
            if (currentlyExpanded && currentlyExpanded !== card) {
                currentlyExpanded.classList.remove('expanded');
            }
            card.classList.toggle('expanded');
        });

        // Magnetic effect
        card.addEventListener('mousemove', (e) => {
            const { left, top, width, height } = card.getBoundingClientRect();
            const x = e.clientX - left;
            const y = e.clientY - top;
            
            const xc = width / 2;
            const yc = height / 2;
            
            const dx = x - xc;
            const dy = y - yc;
            
            card.style.transform = `
                perspective(1000px)
                rotateY(${dx / 20}deg)
                rotateX(${-dy / 20}deg)
                translateZ(10px)
            `;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'none';
        });
    });

    // Category Filters
    const categoryButtons = document.querySelectorAll('.category-btn');
    const skillCards = document.querySelectorAll('.skill-card');
    
    categoryButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            categoryButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            button.classList.add('active');
            
            const category = button.getAttribute('data-category');
            
            // Filter skills
            skillCards.forEach(card => {
                if (category === 'all' || card.getAttribute('data-category') === category) {
                    card.style.display = 'block';
                    card.classList.add('aos-animate');
                } else {
                    card.style.display = 'none';
                    card.classList.remove('aos-animate');
                }
            });
        });
    });

    // Floating Badges
    function createFloatingBadges() {
        const container = document.querySelector('.floating-badges');
        const badges = ['html', 'css', 'javascript', 'python', 'java'];
        
        badges.forEach((badge, index) => {
            const div = document.createElement('div');
            div.className = 'badge';
            div.innerHTML = `<img src="../assets/images/${badge}.svg" alt="${badge}">`;
            
            // Random position
            div.style.left = `${Math.random() * 90}%`;
            div.style.top = `${Math.random() * 90}%`;
            
            // Random animation delay
            div.style.animationDelay = `${index * 0.5}s`;
            
            container.appendChild(div);
        });
    }

    createFloatingBadges();

    // Particle Effect
    particlesJS('particles', {
        particles: {
            number: {
                value: 20,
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
                type: "circle"
            },
            opacity: {
                value: 0.5,
                random: true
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
                direction: "none",
                random: true,
                straight: false,
                out_mode: "out",
                bounce: false,
            }
        },
        interactivity: {
            detect_on: "canvas",
            events: {
                onhover: {
                    enable: true,
                    mode: "grab"
                },
                onclick: {
                    enable: true,
                    mode: "push"
                },
                resize: true
            }
        },
        retina_detect: true
    });

    // Update particles color on theme change
    document.getElementById('theme-toggle').addEventListener('click', () => {
        setTimeout(() => {
            const accentColor = getComputedStyle(document.documentElement)
                .getPropertyValue('--accent-color')
                .trim();
            
            pJSDom[0].pJS.particles.color.value = accentColor;
            pJSDom[0].pJS.particles.line_linked.color = accentColor;
            pJSDom[0].pJS.fn.particlesRefresh();
        }, 100);
    });

    // Skill card hover sound effect
    const playHoverSound = () => {
        const audio = new Audio('../assets/sounds/hover.mp3');
        audio.volume = 0.1;
        audio.play().catch(() => {}); // Ignore errors if sound can't play
    };

    skillCards.forEach(card => {
        card.addEventListener('mouseenter', playHoverSound);
    });
});
