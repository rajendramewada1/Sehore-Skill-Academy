// Sehore Skill Academy - Main JavaScript File
// Interactive features and smooth user experience enhancements

document.addEventListener('DOMContentLoaded', function() {
    
    // Mobile menu toggle
    initializeMobileMenu();
    
    // Smooth scrolling for anchor links
    initializeSmoothScrolling();
    
    // Intersection Observer for animations
    initializeScrollAnimations();
    
    // Form handling
    initializeFormHandling();
    
    // Statistics counter animation
    initializeCounterAnimation();
    
    // Course enrollment handlers
    initializeCourseEnrollment();
    
    // Search functionality
    initializeSearch();
    
    // Theme and accessibility
    initializeAccessibility();
    
    console.log('🎓 Sehore Skill Academy website loaded successfully!');
});

// Mobile Menu Functionality
function initializeMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', function() {
            const isHidden = mobileMenu.classList.contains('hidden');
            
            if (isHidden) {
                mobileMenu.classList.remove('hidden');
                mobileMenu.classList.add('show');
                mobileMenuBtn.innerHTML = '<i class="fas fa-times text-xl"></i>';
            } else {
                mobileMenu.classList.add('hidden');
                mobileMenu.classList.remove('show');
                mobileMenuBtn.innerHTML = '<i class="fas fa-bars text-xl"></i>';
            }
        });
        
        // Close mobile menu when clicking on links
        const mobileLinks = mobileMenu.querySelectorAll('a');
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.add('hidden');
                mobileMenu.classList.remove('show');
                mobileMenuBtn.innerHTML = '<i class="fas fa-bars text-xl"></i>';
            });
        });
    }
}

// Smooth Scrolling for Navigation Links
function initializeSmoothScrolling() {
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href === '#' || href === '#top') return;
            
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                
                const headerOffset = 80;
                const elementPosition = target.offsetTop;
                const offsetPosition = elementPosition - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Scroll Animations using Intersection Observer
function initializeScrollAnimations() {
    const animationElements = document.querySelectorAll('.animate-fade-in-up, .animate-fade-in-right, .benefit-card, .course-card');
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                
                // Add bounce animation to cards
                if (entry.target.classList.contains('benefit-card') || 
                    entry.target.classList.contains('course-card')) {
                    entry.target.style.animation = 'bounceIn 0.6s ease-out';
                }
                
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    animationElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
    });
}

// Form Handling and Validation
function initializeFormHandling() {
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(form);
            const formObject = {};
            
            // Convert FormData to object
            formData.forEach((value, key) => {
                formObject[key] = value;
            });
            
            // Basic validation
            if (validateForm(formObject)) {
                handleFormSubmission(formObject, form);
            }
        });
    });
}

// Form Validation
function validateForm(data) {
    const errors = [];
    
    if (!data.name || data.name.trim().length < 2) {
        errors.push('Name must be at least 2 characters long');
    }
    
    if (!data.phone || !/^[6-9]\d{9}$/.test(data.phone)) {
        errors.push('Please enter a valid Indian phone number');
    }
    
    if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
        errors.push('Please enter a valid email address');
    }
    
    if (errors.length > 0) {
        showMessage(errors.join('<br>'), 'error');
        return false;
    }
    
    return true;
}

// Handle Form Submission
function handleFormSubmission(data, form) {
    // Show loading state
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<div class="spinner mr-2"></div>Sending...';
    submitBtn.disabled = true;
    
    // Simulate form submission (in real app, this would be an API call)
    setTimeout(() => {
        showMessage('Thank you! हमारी team आपसे जल्द ही contact करेगी। 📞', 'success');
        form.reset();
        
        // Reset button
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        
        // Track form submission for analytics
        if (typeof gtag !== 'undefined') {
            gtag('event', 'form_submit', {
                'event_category': 'Contact',
                'event_label': 'Contact Form'
            });
        }
        
    }, 1500);
}

// Message Display System
function showMessage(message, type = 'info') {
    // Remove existing messages
    const existingMessages = document.querySelectorAll('.success-message, .error-message');
    existingMessages.forEach(msg => msg.remove());
    
    const messageDiv = document.createElement('div');
    messageDiv.className = type === 'error' ? 'error-message' : 'success-message';
    messageDiv.innerHTML = `
        <div class="flex items-center">
            <i class="fas ${type === 'error' ? 'fa-exclamation-triangle' : 'fa-check-circle'} mr-3"></i>
            <div>${message}</div>
        </div>
    `;
    
    // Insert message at the top of the page
    document.body.insertBefore(messageDiv, document.body.firstChild);
    
    // Show message with animation
    setTimeout(() => {
        messageDiv.classList.add('show');
    }, 100);
    
    // Auto hide after 5 seconds
    setTimeout(() => {
        messageDiv.classList.remove('show');
        setTimeout(() => {
            messageDiv.remove();
        }, 300);
    }, 5000);
}

// Statistics Counter Animation
function initializeCounterAnimation() {
    const counters = document.querySelectorAll('.stat-counter');
    
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    counters.forEach(counter => {
        counterObserver.observe(counter);
    });
}

// Animate Counter Numbers
function animateCounter(element) {
    const target = element.textContent;
    const isPercentage = target.includes('%');
    const isCurrency = target.includes('₹');
    const isPlus = target.includes('+');
    
    // Extract number
    let number = parseInt(target.replace(/[^\d]/g, ''));
    
    if (isNaN(number)) return;
    
    let current = 0;
    const increment = number / 50; // Animation duration
    const timer = setInterval(() => {
        current += increment;
        
        if (current >= number) {
            current = number;
            clearInterval(timer);
        }
        
        let displayValue = Math.floor(current).toString();
        
        // Add formatting back
        if (isCurrency) displayValue = '₹' + displayValue;
        if (isPercentage) displayValue += '%';
        if (isPlus) displayValue += '+';
        if (target.includes('K')) displayValue += 'K';
        
        element.textContent = displayValue;
    }, 20);
}

// Course Enrollment System
function initializeCourseEnrollment() {
    const enrollButtons = document.querySelectorAll('button:contains("Enroll Now"), a:contains("Enroll Now")');
    
    enrollButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Get course information
            const courseCard = this.closest('.course-card, .bg-white');
            const courseName = courseCard ? courseCard.querySelector('h3, h4')?.textContent : 'Course';
            
            showEnrollmentModal(courseName);
        });
    });
}

// Show Enrollment Modal
function showEnrollmentModal(courseName) {
    // Create modal HTML
    const modalHTML = `
        <div id="enrollment-modal" class="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
            <div class="bg-white rounded-2xl max-w-md w-full p-6 transform transition-all">
                <div class="text-center mb-6">
                    <i class="fas fa-graduation-cap text-4xl text-primary mb-3"></i>
                    <h3 class="text-2xl font-bold text-gray-900">Enroll in ${courseName}</h3>
                    <p class="text-gray-600">आज ही admission confirm करें!</p>
                </div>
                
                <form id="enrollment-form" class="space-y-4">
                    <div>
                        <input type="text" name="name" required placeholder="Your Full Name" 
                               class="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary">
                    </div>
                    <div>
                        <input type="tel" name="phone" required placeholder="Phone Number" 
                               class="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary">
                    </div>
                    <div>
                        <input type="email" name="email" placeholder="Email (Optional)" 
                               class="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary">
                    </div>
                    <div>
                        <select name="batch" class="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary">
                            <option value="">Select Preferred Batch</option>
                            <option value="morning">Morning (9 AM - 12 PM)</option>
                            <option value="afternoon">Afternoon (1 PM - 4 PM)</option>
                            <option value="evening">Evening (5 PM - 8 PM)</option>
                            <option value="weekend">Weekend Only</option>
                        </select>
                    </div>
                    
                    <div class="flex space-x-3">
                        <button type="button" onclick="closeEnrollmentModal()" 
                                class="flex-1 px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                            Cancel
                        </button>
                        <button type="submit" 
                                class="flex-1 px-4 py-3 bg-primary hover:bg-indigo-700 text-white rounded-lg transition-colors">
                            <i class="fas fa-rocket mr-2"></i>Enroll Now
                        </button>
                    </div>
                </form>
            </div>
        </div>
    `;
    
    // Add modal to body
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    
    // Handle form submission
    const enrollmentForm = document.getElementById('enrollment-form');
    enrollmentForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = new FormData(this);
        const data = Object.fromEntries(formData);
        data.course = courseName;
        
        if (validateForm(data)) {
            // Close modal
            closeEnrollmentModal();
            
            // Show success message
            showMessage(`🎉 Enrollment successful for ${courseName}! हमारी team आपसे जल्द contact करेगी।`, 'success');
            
            // Track enrollment
            if (typeof gtag !== 'undefined') {
                gtag('event', 'course_enrollment', {
                    'event_category': 'Enrollment',
                    'event_label': courseName
                });
            }
        }
    });
}

// Close Enrollment Modal
function closeEnrollmentModal() {
    const modal = document.getElementById('enrollment-modal');
    if (modal) {
        modal.remove();
    }
}

// Search Functionality
function initializeSearch() {
    // Create search overlay if it doesn't exist
    if (!document.getElementById('search-overlay')) {
        const searchHTML = `
            <div id="search-overlay" class="hidden fixed inset-0 bg-black bg-opacity-50 z-50 flex items-start justify-center pt-20">
                <div class="bg-white rounded-2xl max-w-2xl w-full mx-4 p-6">
                    <div class="relative">
                        <input type="text" id="search-input" placeholder="Search courses, pages, content..." 
                               class="w-full px-4 py-3 pl-12 border rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary">
                        <i class="fas fa-search absolute left-4 top-4 text-gray-400"></i>
                        <button onclick="closeSearch()" class="absolute right-4 top-4 text-gray-400 hover:text-gray-600">
                            <i class="fas fa-times"></i>
                        </button>
                    </div>
                    <div id="search-results" class="mt-4 space-y-2 max-h-64 overflow-y-auto"></div>
                </div>
            </div>
        `;
        document.body.insertAdjacentHTML('beforeend', searchHTML);
    }
    
    // Search trigger (Ctrl+K or Cmd+K)
    document.addEventListener('keydown', function(e) {
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            openSearch();
        }
        
        if (e.key === 'Escape') {
            closeSearch();
        }
    });
    
    // Search input handler
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.addEventListener('input', debounce(performSearch, 300));
    }
}

// Open Search Overlay
function openSearch() {
    const searchOverlay = document.getElementById('search-overlay');
    const searchInput = document.getElementById('search-input');
    
    if (searchOverlay && searchInput) {
        searchOverlay.classList.remove('hidden');
        searchInput.focus();
    }
}

// Close Search Overlay
function closeSearch() {
    const searchOverlay = document.getElementById('search-overlay');
    if (searchOverlay) {
        searchOverlay.classList.add('hidden');
        document.getElementById('search-input').value = '';
        document.getElementById('search-results').innerHTML = '';
    }
}

// Perform Search
function performSearch() {
    const query = document.getElementById('search-input').value.toLowerCase().trim();
    const resultsContainer = document.getElementById('search-results');
    
    if (query.length < 2) {
        resultsContainer.innerHTML = '';
        return;
    }
    
    // Sample search data (in real app, this would come from API or indexed content)
    const searchData = [
        { title: 'Junior Computer Wizards', type: 'Course', url: 'courses.html', description: 'Class 6-10 के लिए basic computer course' },
        { title: 'Web Development', type: 'Course', url: 'courses.html', description: 'HTML, CSS, JavaScript सीखें' },
        { title: 'Game Development', type: 'Course', url: 'courses.html', description: 'अपना game बनाना सीखें' },
        { title: 'Content Creation', type: 'Course', url: 'courses.html', description: 'YouTube channel बनाएं' },
        { title: 'Career Guidance', type: 'Page', url: 'career.html', description: '10th/12th के बाद क्या करें' },
        { title: 'Job Placement', type: 'Page', url: 'jobs.html', description: 'Job opportunities और placement support' },
        { title: 'About Academy', type: 'Page', url: 'about.html', description: 'हमारी story और team' }
    ];
    
    // Filter results based on query
    const results = searchData.filter(item => 
        item.title.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query)
    );
    
    // Display results
    if (results.length > 0) {
        resultsContainer.innerHTML = results.map(result => `
            <div class="p-3 hover:bg-gray-50 rounded-lg cursor-pointer border border-gray-100" 
                 onclick="window.location.href='${result.url}'">
                <div class="flex items-center">
                    <i class="fas ${result.type === 'Course' ? 'fa-book' : 'fa-file-alt'} text-primary mr-3"></i>
                    <div class="flex-1">
                        <div class="font-semibold text-gray-900">${result.title}</div>
                        <div class="text-sm text-gray-600">${result.description}</div>
                    </div>
                    <span class="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">${result.type}</span>
                </div>
            </div>
        `).join('');
    } else {
        resultsContainer.innerHTML = `
            <div class="p-4 text-center text-gray-500">
                <i class="fas fa-search text-2xl mb-2"></i>
                <p>No results found for "${query}"</p>
                <p class="text-sm">Try searching for courses, career guidance, or placement</p>
            </div>
        `;
    }
}

// Accessibility Features
function initializeAccessibility() {
    // Focus management for keyboard navigation
    document.addEventListener('keydown', function(e) {
        // Skip to main content with Tab key
        if (e.key === 'Tab' && e.shiftKey === false && document.activeElement === document.body) {
            const mainContent = document.querySelector('main, [role="main"], .main-content');
            if (mainContent) {
                mainContent.focus();
                e.preventDefault();
            }
        }
    });
    
    // Add focus indicators for keyboard users
    document.addEventListener('keydown', function() {
        document.body.classList.add('keyboard-user');
    });
    
    document.addEventListener('mousedown', function() {
        document.body.classList.remove('keyboard-user');
    });
    
    // Enhance form accessibility
    const formInputs = document.querySelectorAll('input, select, textarea');
    formInputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.closest('.form-group, div')?.classList.add('focused');
        });
        
        input.addEventListener('blur', function() {
            this.closest('.form-group, div')?.classList.remove('focused');
        });
    });
}

// Utility Functions

// Debounce function for search
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Smooth scroll to top
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Add scroll to top button
function addScrollToTopButton() {
    const scrollBtn = document.createElement('button');
    scrollBtn.innerHTML = '<i class="fas fa-chevron-up"></i>';
    scrollBtn.className = 'fixed bottom-8 right-8 bg-primary hover:bg-indigo-700 text-white p-3 rounded-full shadow-lg transition-all duration-300 z-40 opacity-0 pointer-events-none';
    scrollBtn.id = 'scroll-to-top';
    scrollBtn.setAttribute('aria-label', 'Scroll to top');
    
    scrollBtn.addEventListener('click', scrollToTop);
    
    document.body.appendChild(scrollBtn);
    
    // Show/hide based on scroll position
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            scrollBtn.style.opacity = '1';
            scrollBtn.style.pointerEvents = 'auto';
        } else {
            scrollBtn.style.opacity = '0';
            scrollBtn.style.pointerEvents = 'none';
        }
    });
}

// Initialize scroll to top button
addScrollToTopButton();

// Performance optimization - Lazy load images
function initializeLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                observer.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Error handling for missing elements
function handleMissingElements() {
    // Check for critical elements and provide fallbacks
    if (!document.querySelector('nav')) {
        console.warn('Navigation element not found');
    }
    
    // Gracefully handle missing JavaScript dependencies
    if (typeof IntersectionObserver === 'undefined') {
        console.warn('IntersectionObserver not supported, using fallback');
        // Provide fallback functionality
    }
}

// Initialize all features when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    initializeLazyLoading();
    handleMissingElements();
});

// Global functions that can be called from HTML
window.closeEnrollmentModal = closeEnrollmentModal;
window.openSearch = openSearch;
window.closeSearch = closeSearch;
window.scrollToTop = scrollToTop;