document.addEventListener('DOMContentLoaded', function() {
    // Initialize AOS
    AOS.init({
        duration: 800,
        easing: 'ease-in-out',
        once: true
    });

    // Form validation and submission
    const contactForm = document.getElementById('contact-form');
    const loadingAnimation = document.querySelector('.loading-animation');
    const successMessage = document.querySelector('.success-message');

    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            // Show loading animation
            loadingAnimation.classList.add('active');

            // Simulate form submission
            await new Promise(resolve => setTimeout(resolve, 2000));

            // Hide loading animation
            loadingAnimation.classList.remove('active');

            // Show success message
            successMessage.classList.add('show');
            setTimeout(() => {
                successMessage.classList.remove('show');
            }, 3000);

            // Reset form
            contactForm.reset();
        });
    }

    // Contact card hover effect
    const contactCards = document.querySelectorAll('.contact-card');
    
    contactCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const { left, top, width, height } = card.getBoundingClientRect();
            const x = (e.clientX - left) / width - 0.5;
            const y = (e.clientY - top) / height - 0.5;
            
            card.style.transform = `
                perspective(1000px)
                rotateY(${x * 20}deg)
                rotateX(${-y * 20}deg)
                scale3d(1.02, 1.02, 1.02)
            `;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'none';
        });
    });

    // Floating labels animation
    const formControls = document.querySelectorAll('.form-control');
    
    formControls.forEach(control => {
        // Check initial state
        if (control.value) {
            control.classList.add('has-value');
        }

        // Input events
        control.addEventListener('input', () => {
            if (control.value) {
                control.classList.add('has-value');
            } else {
                control.classList.remove('has-value');
            }
        });

        // Focus events for animation
        control.addEventListener('focus', () => {
            control.parentElement.classList.add('focused');
        });

        control.addEventListener('blur', () => {
            control.parentElement.classList.remove('focused');
        });
    });

    // Social links hover sound
    const socialLinks = document.querySelectorAll('.social-link');
    
    socialLinks.forEach(link => {
        link.addEventListener('mouseenter', () => {
            const audio = new Audio('../assets/sounds/hover.mp3');
            audio.volume = 0.1;
            audio.play().catch(() => {}); // Ignore errors if sound can't play
        });
    });

    // Submit button ripple effect
    const submitBtn = document.querySelector('.submit-btn');
    
    if (submitBtn) {
        submitBtn.addEventListener('click', function(e) {
            const x = e.clientX - e.target.offsetLeft;
            const y = e.clientY - e.target.offsetTop;

            const ripples = document.createElement('span');
            ripples.style.left = x + 'px';
            ripples.style.top = y + 'px';
            this.appendChild(ripples);

            setTimeout(() => {
                ripples.remove();
            }, 1000);
        });
    }

    // Copy to clipboard functionality
    const contactValues = document.querySelectorAll('.contact-value');
    
    contactValues.forEach(value => {
        value.addEventListener('click', async () => {
            const text = value.textContent;
            try {
                await navigator.clipboard.writeText(text);
                
                // Show copy feedback
                const originalText = value.textContent;
                value.textContent = 'Copied!';
                value.style.color = 'var(--accent-color)';
                
                setTimeout(() => {
                    value.textContent = originalText;
                    value.style.color = '';
                }, 1500);
            } catch (err) {
                console.error('Failed to copy text: ', err);
            }
        });
    });

    // Lazy load map iframe
    const mapSection = document.querySelector('.map-section');
    
    if (mapSection) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const iframe = mapSection.querySelector('iframe');
                    iframe.src = iframe.getAttribute('data-src');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        observer.observe(mapSection);
    }

    // Particle background effect
    particlesJS('particles', {
        particles: {
            number: {
                value: 15,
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
});
