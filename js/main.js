// Initialize AOS (Animate on Scroll)
AOS.init({
    duration: 1000,
    once: true
});

// Typing Animation
const typed = new Typed('.typing-text', {
    strings: [
        'Computer Engineering Student',
        'Web Developer',
        'Problem Solver',
        'Tech Enthusiast'
    ],
    typeSpeed: 50,
    backSpeed: 30,
    backDelay: 1000,
    loop: true
});

// Skills Data
const skills = [
    { name: 'Python', level: 85 },
    { name: 'Java', level: 80 },
    { name: 'C/C++', level: 85 },
    { name: 'SQL', level: 75 },
    { name: 'HTML', level: 90 },
    { name: 'CSS', level: 85 },
    { name: 'JavaScript', level: 80 },
    { name: 'DSA', level: 80 }
];

// Add skill bars
function initializeSkills() {
    const skillsGroup = document.querySelector('.skills-group');
    skills.forEach(skill => {
        const skillHTML = `
            <div class="skill-item" data-aos="fade-up">
                <div class="skill-info">
                    <span>${skill.name}</span>
                    <span>${skill.level}%</span>
                </div>
                <div class="progress">
                    <div class="progress-bar" role="progressbar" style="width: 0%" data-width="${skill.level}%"></div>
                </div>
            </div>
        `;
        skillsGroup.innerHTML += skillHTML;
    });
}

// Animate skill bars on scroll
function animateSkills() {
    const skillBars = document.querySelectorAll('.progress-bar');
    skillBars.forEach(bar => {
        const width = bar.getAttribute('data-width');
        bar.style.width = width;
    });
}

// Sample projects data
const projects = [
    {
        title: 'Portfolio Website',
        description: 'Personal portfolio website built with HTML, CSS, and JavaScript',
        image: 'assets/images/portfolio.jpg',
        github: '#',
        demo: '#'
    },
    // Add more projects here
];

// Populate projects
function populateProjects() {
    const projectsGrid = document.getElementById('projects-grid');
    projects.forEach(project => {
        const projectHTML = `
            <div class="col-md-6 col-lg-4 mb-4" data-aos="fade-up">
                <div class="project-card">
                    <img src="${project.image}" alt="${project.title}" class="project-image">
                    <div class="project-content">
                        <h3>${project.title}</h3>
                        <p>${project.description}</p>
                        <div class="project-links">
                            <a href="${project.github}" class="btn btn-primary btn-sm" target="_blank">
                                <i class="fab fa-github"></i> GitHub
                            </a>
                            <a href="${project.demo}" class="btn btn-secondary btn-sm" target="_blank">
                                <i class="fas fa-external-link-alt"></i> Demo
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        `;
        projectsGrid.innerHTML += projectHTML;
    });
}

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Form submission
const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        // Add form submission logic here
        alert('Thank you for your message! I will get back to you soon.');
        this.reset();
    });
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeSkills();
    populateProjects();
    
    // Animate skills when they come into view
    const skillsSection = document.getElementById('skills');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateSkills();
                observer.unobserve(entry.target);
            }
        });
    });
    
    if (skillsSection) {
        observer.observe(skillsSection);
    }
});
