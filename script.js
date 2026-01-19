// ===== PORTFOLIO WEBSITE - INTERACTIVE FEATURES =====
// Comprehensive JavaScript for enhanced user experience with form validation,
// project filtering, lightbox effects, and accessibility support

console.log('Portfolio script loaded successfully');

// ===== 1. NAVIGATION MENU TOGGLE =====
// Create and manage hamburger menu for mobile navigation

function initializeMenuToggle() {
    // Create hamburger button if it doesn't exist
    const nav = document.querySelector('nav');
    const header = document.querySelector('header');
    
    // Check if hamburger button already exists
    let menuBtn = document.querySelector('.hamburger-btn');
    if (!menuBtn && nav) {
        menuBtn = document.createElement('button');
        menuBtn.className = 'hamburger-btn';
        menuBtn.setAttribute('aria-label', 'Toggle Navigation Menu');
        menuBtn.setAttribute('aria-expanded', 'false');
        menuBtn.innerHTML = '<span></span><span></span><span></span>';
        header.appendChild(menuBtn);
        console.log('Hamburger menu created');
    }

    if (menuBtn && nav) {
        menuBtn.addEventListener('click', toggleMenu);
        nav.addEventListener('click', (e) => {
            if (e.target.tagName === 'A') {
                closeMenu();
            }
        });
    }
}

function toggleMenu() {
    const nav = document.querySelector('nav ul');
    const menuBtn = document.querySelector('.hamburger-btn');
    
    if (nav && menuBtn) {
        nav.classList.toggle('menu-open');
        const isOpen = nav.classList.contains('menu-open');
        menuBtn.setAttribute('aria-expanded', isOpen);
        console.log('Menu toggled. Open:', isOpen);
    }
}

function closeMenu() {
    const nav = document.querySelector('nav ul');
    const menuBtn = document.querySelector('.hamburger-btn');
    
    if (nav && menuBtn) {
        nav.classList.remove('menu-open');
        menuBtn.setAttribute('aria-expanded', 'false');
        console.log('Menu closed');
    }
}

// ===== 2. SMOOTH SCROLLING =====
// Enhance smooth scroll behavior for navigation links

function initializeSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                console.log('Scrolled to section:', targetId);
            }
        });
    });
}

// ===== 3. PROJECT FILTERING =====
// Filter projects by category

function initializeProjectFiltering() {
    // Create filter buttons
    const projectsSection = document.querySelector('#projects');
    if (!projectsSection) return;

    const filterContainer = document.createElement('div');
    filterContainer.className = 'filter-buttons';
    filterContainer.setAttribute('role', 'group');
    filterContainer.setAttribute('aria-label', 'Filter projects by category');

    const categories = ['All', 'Web Development', 'Web Design', 'Full Stack'];
    
    categories.forEach(category => {
        const btn = document.createElement('button');
        btn.textContent = category;
        btn.className = 'filter-btn' + (category === 'All' ? ' active' : '');
        btn.dataset.category = category;
        btn.addEventListener('click', () => filterProjects(category, btn));
        filterContainer.appendChild(btn);
    });

    projectsSection.insertBefore(filterContainer, projectsSection.querySelector('h2').nextElementSibling);
    console.log('Project filter buttons created');

    // Add categories to projects
    const articles = projectsSection.querySelectorAll('article');
    const projectCategories = ['Web Development', 'Full Stack', 'Web Design'];
    articles.forEach((article, index) => {
        article.dataset.category = projectCategories[index % projectCategories.length];
    });
}

function filterProjects(category, button) {
    const articles = document.querySelectorAll('#projects article');
    let visibleCount = 0;

    articles.forEach(article => {
        const articleCategory = article.dataset.category;
        const shouldShow = category === 'All' || articleCategory === category;
        
        article.style.display = shouldShow ? 'block' : 'none';
        if (shouldShow) visibleCount++;
    });

    // Update active button
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    if (button) {
        button.classList.add('active');
    }

    console.log(`Filtered projects. Category: ${category}. Visible: ${visibleCount}`);
}

// ===== 4. LIGHTBOX EFFECT =====
// Display images in modal view when clicked

function initializeLightbox() {
    const images = document.querySelectorAll('#projects img');
    
    if (images.length === 0) {
        console.log('No images found for lightbox');
        return;
    }

    // Create lightbox modal
    const lightbox = document.createElement('div');
    lightbox.id = 'lightbox';
    lightbox.className = 'lightbox';
    lightbox.innerHTML = `
        <div class="lightbox-content">
            <button class="lightbox-close" aria-label="Close image view">&times;</button>
            <img class="lightbox-image" src="" alt="">
            <div class="lightbox-caption"></div>
        </div>
    `;
    document.body.appendChild(lightbox);

    const lightboxImg = lightbox.querySelector('.lightbox-image');
    const lightboxCaption = lightbox.querySelector('.lightbox-caption');
    const closeBtn = lightbox.querySelector('.lightbox-close');

    // Add click handlers to images
    images.forEach(img => {
        img.style.cursor = 'pointer';
        img.addEventListener('click', (e) => {
            e.preventDefault();
            lightboxImg.src = img.src;
            lightboxCaption.textContent = img.alt || 'Project image';
            lightbox.classList.add('active');
            console.log('Lightbox opened for image:', img.alt);
        });
    });

    // Close lightbox
    closeBtn.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });

    // Keyboard support
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && lightbox.classList.contains('active')) {
            closeLightbox();
        }
    });

    function closeLightbox() {
        lightbox.classList.remove('active');
        console.log('Lightbox closed');
    }
}

// ===== 5. FORM VALIDATION =====
// Real-time form validation with user feedback

function initializeFormValidation() {
    const form = document.querySelector('form');
    if (!form) {
        console.log('Form not found');
        return;
    }

    const inputs = form.querySelectorAll('input[type="text"], input[type="email"], textarea');
    
    inputs.forEach(input => {
        // Real-time validation
        input.addEventListener('blur', () => validateField(input));
        input.addEventListener('input', () => {
            if (input.classList.contains('error')) {
                validateField(input);
            }
        });
    });

    // Form submission
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        let isValid = true;
        inputs.forEach(input => {
            if (!validateField(input)) {
                isValid = false;
            }
        });

        if (isValid) {
            submitForm(form);
        } else {
            console.log('Form validation failed');
        }
    });

    console.log('Form validation initialized');
}

function validateField(field) {
    const fieldName = field.name;
    const value = field.value.trim();
    let isValid = true;
    let errorMessage = '';

    // Remove existing error message
    const existingError = field.parentElement.querySelector('.error-message');
    if (existingError) {
        existingError.remove();
    }

    // Validation rules
    if (value === '') {
        isValid = false;
        errorMessage = `${fieldName.charAt(0).toUpperCase() + fieldName.slice(1)} is required`;
    } else if (fieldName === 'email') {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            isValid = false;
            errorMessage = 'Please enter a valid email address';
        }
    } else if (fieldName === 'message' && value.length < 10) {
        isValid = false;
        errorMessage = 'Message must be at least 10 characters long';
    }

    // Display error or success
    if (!isValid) {
        field.classList.add('error');
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.setAttribute('role', 'alert');
        errorDiv.textContent = errorMessage;
        field.parentElement.appendChild(errorDiv);
        console.log(`Validation error - ${fieldName}: ${errorMessage}`);
    } else {
        field.classList.remove('error');
        field.classList.add('success');
        console.log(`Validation success - ${fieldName}`);
    }

    return isValid;
}

function submitForm(form) {
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);
    
    console.log('Form submitted with data:', data);
    
    // Show success message
    const successMessage = document.createElement('div');
    successMessage.className = 'success-message';
    successMessage.setAttribute('role', 'status');
    successMessage.setAttribute('aria-live', 'polite');
    successMessage.textContent = 'Thank you! Your message has been sent successfully.';
    
    form.appendChild(successMessage);

    // Reset form
    form.reset();
    form.querySelectorAll('input, textarea').forEach(field => {
        field.classList.remove('error', 'success');
    });

    // Remove success message after 5 seconds
    setTimeout(() => {
        successMessage.remove();
    }, 5000);
}

// ===== 6. ACCESSIBILITY ENHANCEMENTS =====
// Improve keyboard navigation and screen reader support

function initializeAccessibility() {
    // Make all interactive elements keyboard accessible
    document.addEventListener('keydown', (e) => {
        // Skip link keyboard activation
        if (e.key === 'Enter' || e.key === ' ') {
            const focused = document.activeElement;
            if (focused && (focused.tagName === 'A' || focused.tagName === 'BUTTON')) {
                focused.click();
            }
        }
    });

    // Add focus visible styles
    document.addEventListener('keydown', () => {
        document.body.classList.add('keyboard-nav');
    });

    document.addEventListener('mousedown', () => {
        document.body.classList.remove('keyboard-nav');
    });

    console.log('Accessibility features initialized');
}

// ===== 7. INITIALIZE ALL FEATURES ON PAGE LOAD =====

document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM Content Loaded - Initializing all features');
    
    try {
        initializeMenuToggle();
        initializeSmoothScroll();
        initializeProjectFiltering();
        initializeLightbox();
        initializeFormValidation();
        initializeAccessibility();
        
        console.log('✓ All features initialized successfully');
    } catch (error) {
        console.error('Error during initialization:', error);
    }
});

// ===== 8. ERROR HANDLING & DEBUGGING =====

window.addEventListener('error', (event) => {
    console.error('Runtime error:', event.error);
});

// Log page visibility changes
document.addEventListener('visibilitychange', () => {
    console.log('Page visibility changed:', document.hidden ? 'hidden' : 'visible');
});
