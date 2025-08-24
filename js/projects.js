document.addEventListener('DOMContentLoaded', function() {
    // Initialize AOS
    AOS.init({
        duration: 800,
        easing: 'ease-in-out',
        once: true
    });

    // Project filtering
    const categoryButtons = document.querySelectorAll('.category-btn');
    const projectCards = document.querySelectorAll('.project-card');

    categoryButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            categoryButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            button.classList.add('active');
            
            const category = button.getAttribute('data-category');
            
            // Filter projects
            projectCards.forEach(card => {
                if (category === 'all' || card.getAttribute('data-category') === category) {
                    card.style.display = 'block';
                    card.classList.add('show');
                } else {
                    card.style.display = 'none';
                    card.classList.remove('show');
                }
            });
        });
    });

    // Project Modal
    const projectModal = new bootstrap.Modal(document.getElementById('projectModal'));
    const modalTitle = document.querySelector('#projectModal .modal-title');
    const modalBody = document.querySelector('#projectModal .modal-body');

    projectCards.forEach(card => {
        card.addEventListener('click', () => {
            const title = card.querySelector('h3').textContent;
            const description = card.querySelector('p').textContent;
            const tech = Array.from(card.querySelectorAll('.project-tech span'))
                .map(span => span.textContent)
                .join(', ');
            
            modalTitle.textContent = title;
            modalBody.innerHTML = `
                <div class="project-details">
                    <img src="${card.querySelector('img').src}" alt="${title}" class="img-fluid mb-3">
                    <h4>Description</h4>
                    <p>${description}</p>
                    <h4>Technologies Used</h4>
                    <p>${tech}</p>
                </div>
            `;
            
            projectModal.show();
        });
    });
});
