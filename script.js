// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Mobile menu toggle
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Project modal functionality
const modal = document.getElementById('project-modal');
const modalTitle = document.getElementById('modal-title');
const modalImage = document.getElementById('modal-image');
const closeBtn = document.querySelector('.close-btn');
const prevBtn = document.querySelector('.prev-btn');
const nextBtn = document.querySelector('.next-btn');

// Sample project data (replace with your real screenshots)
const projects = {
    1: {
        title: 'E-Commerce Platform',
        images: [
            'images/project1/1.jpg',
            'images/project1/2.jpg',
            'images/project1/3.jpg',
            'images/project1/4.jpg',

        ]
    },
    2: {
        title: 'Portfolio Website',
        images: [
            'images/project2/1.jpg',
            'images/project2/2.jpg',
            'images/project2/3.jpg',
            'images/project2/4.jpg',
        ]
    },
    3: {
        title: 'Task Management App',
        images: [
            'images/project3/1.jpg',
            'images/project3/2.jpg',
            'images/project3/3.jpg',
            'images/project3/4.jpg',
            
        ]
    },
    4: {
        title: 'Weather Dashboard',
        images: [
            'https://via.placeholder.com/600x400?text=Screenshot+1',
            'https://via.placeholder.com/600x400?text=Screenshot+2'
        ]
    }
};

let currentProject = null;
let currentImageIndex = 0;

// Open modal
document.querySelectorAll('.view-project-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        const projectId = e.target.getAttribute('data-project');
        currentProject = projects[projectId];
        currentImageIndex = 0;
        updateModal();
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden'; // Prevent background scroll
    });
});

// Close modal
closeBtn.addEventListener('click', closeModal);
window.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
});
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
    if (e.key === 'ArrowLeft' && currentProject) prevImage();
    if (e.key === 'ArrowRight' && currentProject) nextImage();
});

function closeModal() {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Update modal content
function updateModal() {
    modalTitle.textContent = currentProject.title;
    modalImage.src = currentProject.images[currentImageIndex];
    prevBtn.disabled = currentImageIndex === 0;
    nextBtn.disabled = currentImageIndex === currentProject.images.length - 1;
}

// Navigate images
prevBtn.addEventListener('click', prevImage);
nextBtn.addEventListener('click', nextImage);

function prevImage() {
    if (currentImageIndex > 0) {
        currentImageIndex--;
        updateModal();
    }
}

function nextImage() {
    if (currentImageIndex < currentProject.images.length - 1) {
        currentImageIndex++;
        updateModal();
    }
}

// Simple form submission (placeholder)
document.getElementById('contact-form')?.addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Thank you for your message! (This is a demo - integrate with a backend for real functionality)');
});