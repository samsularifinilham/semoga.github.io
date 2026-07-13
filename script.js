// Navigation function
function navigateTo(pageId) {
    // Hide all pages
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => {
        page.classList.remove('active');
    });
    
    // Show selected page
    const selectedPage = document.getElementById(pageId);
    if (selectedPage) {
        selectedPage.classList.add('active');
    }
    
    // Scroll to top
    window.scrollTo(0, 0);
    
    // Close burger menu if open
    closeBurger();
}

// Scroll to top function
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Scroll to bottom function
function scrollToBottom() {
    window.scrollTo({
        top: document.body.scrollHeight,
        behavior: 'smooth'
    });
}

// Burger menu toggle
function toggleBurger() {
    const burgerContent = document.getElementById('burgerContent');
    const sideLogos = document.querySelector('.side-logos');
    burgerContent.classList.toggle('active');
    // Show side logos when burger menu is open on mobile
    if (burgerContent.classList.contains('active')) {
        sideLogos.style.display = 'block';
    } else {
        sideLogos.style.display = 'none';
    }
}

// Close burger menu
function closeBurger() {
    const burgerContent = document.getElementById('burgerContent');
    const sideLogos = document.querySelector('.side-logos');
    burgerContent.classList.remove('active');
    // Hide side logos when burger menu is closed
    sideLogos.style.display = 'none';
}

// Carousel variables
let currentSlide = 0;
let totalSlides = 0;
let startX = 0;
let endX = 0;

// Initialize carousel
function initCarousel() {
    const slides = document.querySelectorAll('.carousel-slide');
    const indicators = document.querySelectorAll('.indicator');
    totalSlides = slides.length;
    
    // Add touch event listeners for swipe support
    const carouselWrapper = document.getElementById('carouselWrapper');
    if (carouselWrapper) {
        carouselWrapper.addEventListener('touchstart', handleTouchStart, { passive: true });
        carouselWrapper.addEventListener('touchend', handleTouchEnd, { passive: true });
    }
}

// Handle touch start
function handleTouchStart(e) {
    startX = e.touches[0].clientX;
}

// Handle touch end
function handleTouchEnd(e) {
    endX = e.changedTouches[0].clientX;
    handleSwipe();
}

// Handle swipe gesture
function handleSwipe() {
    const diff = startX - endX;
    const threshold = 50; // Minimum swipe distance
    
    if (Math.abs(diff) > threshold) {
        if (diff > 0) {
            // Swipe left - go to next slide
            moveSlide(1);
        } else {
            // Swipe right - go to previous slide
            moveSlide(-1);
        }
    }
}

// Move slide function
function moveSlide(direction) {
    const slides = document.querySelectorAll('.carousel-slide');
    const indicators = document.querySelectorAll('.indicator');
    
    // Remove active class from current slide and indicator
    slides[currentSlide].classList.remove('active');
    indicators[currentSlide].classList.remove('active');
    
    // Calculate new slide index
    currentSlide = (currentSlide + direction + totalSlides) % totalSlides;
    
    // Add active class to new slide and indicator
    slides[currentSlide].classList.add('active');
    indicators[currentSlide].classList.add('active');
    
    // Update carousel position
    updateCarouselPosition();
}

// Go to specific slide
function goToSlide(slideIndex) {
    const slides = document.querySelectorAll('.carousel-slide');
    const indicators = document.querySelectorAll('.indicator');
    
    // Remove active class from current slide and indicator
    slides[currentSlide].classList.remove('active');
    indicators[currentSlide].classList.remove('active');
    
    // Set new slide index
    currentSlide = slideIndex;
    
    // Add active class to new slide and indicator
    slides[currentSlide].classList.add('active');
    indicators[currentSlide].classList.add('active');
    
    // Update carousel position
    updateCarouselPosition();
}

// Update carousel position with 3D animation
function updateCarouselPosition() {
    const wrapper = document.getElementById('carouselWrapper');
    if (wrapper) {
        const offset = -currentSlide * 100;
        wrapper.style.transform = `translateX(${offset}%)`;
        wrapper.style.transition = 'transform 0.8s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
    }
}

// Add 3D flip animation to carousel slides
function addCarouselAnimation() {
    const slides = document.querySelectorAll('.carousel-slide');
    slides.forEach((slide, index) => {
        slide.style.transition = 'all 0.8s ease';
        slide.style.transformStyle = 'preserve-3d';
    });
}

// Auto-play carousel
let autoPlayInterval;
function startAutoPlay() {
    autoPlayInterval = setInterval(() => {
        moveSlide(1);
    }, 4000);
}

function stopAutoPlay() {
    clearInterval(autoPlayInterval);
}

// Pause auto-play on hover
const carouselContainer = document.querySelector('.carousel-container');
if (carouselContainer) {
    carouselContainer.addEventListener('mouseenter', stopAutoPlay);
    carouselContainer.addEventListener('mouseleave', startAutoPlay);
}

// Handle form submission
document.addEventListener('DOMContentLoaded', function() {
    const registrationForm = document.getElementById('registrationForm');
    if (registrationForm) {
        registrationForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Pendaftaran berhasil dikirim! Terima kasih telah mendaftar.');
            this.reset();
        });
    }
    
    // Close burger when clicking outside
    document.addEventListener('click', function(e) {
        const burgerMenu = document.getElementById('burgerMenu');
        if (!burgerMenu.contains(e.target)) {
            closeBurger();
        }
    });
    
    // Initialize carousel
    initCarousel();
});

// Lightbox variables
let currentLightboxIndex = 0;
const albumImages = [
    { src: 'album1.jpg', caption: 'Album 1' },
    { src: 'album2.jpg', caption: 'Album 2' },
    { src: 'album3.jpg', caption: 'Album 3' },
    { src: 'album4.jpg', caption: 'Album 4' },
    { src: 'album5.jpg', caption: 'Album 5' },
    { src: 'album6.jpg', caption: 'Album 6' }
];

// Lightbox functions
function openLightbox(imgSrc, caption) {
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    
    // Find the index of clicked image
    currentLightboxIndex = albumImages.findIndex(img => img.src === imgSrc);
    
    lightboxImg.src = imgSrc;
    lightboxCaption.textContent = caption;
    lightbox.style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    lightbox.style.display = 'none';
    document.body.style.overflow = 'auto';
}

function prevLightbox() {
    currentLightboxIndex = (currentLightboxIndex - 1 + albumImages.length) % albumImages.length;
    updateLightbox();
}

function nextLightbox() {
    currentLightboxIndex = (currentLightboxIndex + 1) % albumImages.length;
    updateLightbox();
}

function updateLightbox() {
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    
    lightboxImg.src = albumImages[currentLightboxIndex].src;
    lightboxCaption.textContent = albumImages[currentLightboxIndex].caption;
}

// Loading screen
function hideLoadingScreen() {
    const loadingScreen = document.getElementById('loadingScreen');
    loadingScreen.style.opacity = '0';
    setTimeout(() => {
        loadingScreen.style.display = 'none';
    }, 500);
}

// Smooth transition for page changes
function addPageTransition() {
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => {
        page.style.transition = 'opacity 0.3s ease';
    });
}

// Initialize on load
window.onload = function() {
    addPageTransition();
    // Hide loading screen after 2 seconds
    setTimeout(hideLoadingScreen, 2000);
};