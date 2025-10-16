// Slideshow animation
const slides = document.querySelectorAll('.slide');
let currentSlide = 0;

function showSlide(index) {
    // Hide all slides
    slides.forEach((slide, i) => {
        slide.classList.remove('active', 'prev');
        
        if (i < index) {
            slide.classList.add('prev');
        }
    });
    
    // Show current slide
    slides[index].classList.add('active');
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
}

function startSlideshow() {
    // Show first slide immediately
    showSlide(0);
    
    // Auto advance slides every 3 seconds
    setInterval(nextSlide, 3000);
}

// Start slideshow when page loads
window.addEventListener('load', () => {
    startSlideshow();
});

// Optional: Click to go to next slide
document.addEventListener('click', () => {
    nextSlide();
});