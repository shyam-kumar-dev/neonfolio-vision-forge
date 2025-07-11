// Neonfolio Portfolio JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Scroll variables
    let scrollY = 0;
    
    // Update scroll position
    function handleScroll() {
        scrollY = window.scrollY;
        updateParallax();
    }
    
    // Parallax effect for hero background
    function updateParallax() {
        const heroBg = document.getElementById('heroBg');
        if (heroBg) {
            heroBg.style.transform = `translateY(${scrollY * 0.5}px)`;
        }
    }
    
    // Smooth scroll to section
    function scrollToSection(sectionId) {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ 
                behavior: 'smooth',
                block: 'start'
            });
        }
    }
    
    // Make scrollToSection available globally
    window.scrollToSection = scrollToSection;
    
    // Intersection Observer for scroll animations
    function initScrollAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -100px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in-view');
                }
            });
        }, observerOptions);
        
        // Observe all elements with animate-on-scroll class
        const animatedElements = document.querySelectorAll('.animate-on-scroll');
        animatedElements.forEach((el) => observer.observe(el));
    }
    
    // Form submission handler
    function initContactForm() {
        const contactForm = document.querySelector('.contact-form');
        if (contactForm) {
            contactForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                // Get form data
                const formData = new FormData(contactForm);
                const name = contactForm.querySelector('input[type="text"]').value;
                const email = contactForm.querySelector('input[type="email"]').value;
                const projectType = contactForm.querySelectorAll('input[type="text"]')[1].value;
                const message = contactForm.querySelector('textarea').value;
                
                // Simple validation
                if (!name || !email || !message) {
                    alert('Please fill in all required fields.');
                    return;
                }
                
                // Simulate form submission
                const submitBtn = contactForm.querySelector('button[type="submit"]');
                const originalText = submitBtn.textContent;
                submitBtn.textContent = 'Sending...';
                submitBtn.disabled = true;
                
                setTimeout(() => {
                    alert('Thank you for your message! I\'ll get back to you within 24 hours.');
                    contactForm.reset();
                    submitBtn.textContent = originalText;
                    submitBtn.disabled = false;
                }, 2000);
            });
        }
    }
    
    // Enhanced floating animation for hero elements
    function initFloatingAnimations() {
        const floatingElements = document.querySelectorAll('.floating');
        
        floatingElements.forEach((element, index) => {
            // Add slight random delay to make animations feel more natural
            const delay = Math.random() * 2;
            element.style.animationDelay = `-${delay}s`;
            
            // Add mouse movement interaction
            document.addEventListener('mousemove', (e) => {
                const rect = element.getBoundingClientRect();
                const centerX = rect.left + rect.width / 2;
                const centerY = rect.top + rect.height / 2;
                
                const deltaX = (e.clientX - centerX) * 0.01;
                const deltaY = (e.clientY - centerY) * 0.01;
                
                element.style.transform += ` translate(${deltaX}px, ${deltaY}px)`;
            });
        });
    }
    
    // Glowing effects on hover
    function initGlowEffects() {
        const glowElements = document.querySelectorAll('.neon-glow-blue, .neon-glow-pink, .neon-glow-purple');
        
        glowElements.forEach(element => {
            element.addEventListener('mouseenter', function() {
                this.style.transform = 'scale(1.02)';
                this.style.transition = 'all 0.3s ease';
            });
            
            element.addEventListener('mouseleave', function() {
                this.style.transform = 'scale(1)';
            });
        });
    }
    
    // Enhanced button interactions
    function initButtonEffects() {
        const buttons = document.querySelectorAll('.btn-neon, .btn-glass, .btn-hero');
        
        buttons.forEach(button => {
            button.addEventListener('mouseenter', function() {
                this.style.boxShadow = '0 0 30px currentColor';
            });
            
            button.addEventListener('mouseleave', function() {
                this.style.boxShadow = '';
            });
            
            button.addEventListener('mousedown', function() {
                this.style.transform = 'scale(0.98)';
            });
            
            button.addEventListener('mouseup', function() {
                this.style.transform = '';
            });
        });
    }
    
    // Typing effect for hero title (optional enhancement)
    function initTypingEffect() {
        const heroTitle = document.querySelector('.hero-title');
        if (heroTitle) {
            const text = heroTitle.innerHTML;
            heroTitle.innerHTML = '';
            
            let index = 0;
            function typeText() {
                if (index < text.length) {
                    heroTitle.innerHTML += text.charAt(index);
                    index++;
                    setTimeout(typeText, 50);
                }
            }
            
            // Start typing effect after a short delay
            setTimeout(typeText, 1000);
        }
    }
    
    // Dynamic background particles
    function initBackgroundParticles() {
        const hero = document.querySelector('.hero-section');
        if (!hero) return;
        
        // Create additional floating particles
        for (let i = 0; i < 5; i++) {
            const particle = document.createElement('div');
            particle.className = 'floating-dot floating';
            particle.style.position = 'absolute';
            particle.style.width = Math.random() * 8 + 4 + 'px';
            particle.style.height = particle.style.width;
            particle.style.backgroundColor = `hsl(${Math.random() * 60 + 180}, 70%, 60%)`;
            particle.style.borderRadius = '50%';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.top = Math.random() * 100 + '%';
            particle.style.opacity = Math.random() * 0.3 + 0.2;
            particle.style.filter = 'blur(1px)';
            particle.style.animationDelay = `-${Math.random() * 6}s`;
            particle.style.animationDuration = Math.random() * 4 + 4 + 's';
            
            const floatingElements = document.querySelector('.floating-elements');
            if (floatingElements) {
                floatingElements.appendChild(particle);
            }
        }
    }
    
    // Navigation active state
    function initNavigationHighlight() {
        const navLinks = document.querySelectorAll('.nav-link');
        const sections = document.querySelectorAll('section[id]');
        
        function highlightActiveSection() {
            const scrollPos = window.scrollY + 100;
            
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.offsetHeight;
                const sectionId = section.getAttribute('id');
                
                if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                    navLinks.forEach(link => {
                        link.classList.remove('active');
                        if (link.textContent.toLowerCase() === sectionId) {
                            link.classList.add('active');
                        }
                    });
                }
            });
        }
        
        window.addEventListener('scroll', highlightActiveSection);
    }
    
    // Initialize all features
    function init() {
        // Core functionality
        window.addEventListener('scroll', handleScroll);
        initScrollAnimations();
        initContactForm();
        
        // Enhanced effects
        initFloatingAnimations();
        initGlowEffects();
        initButtonEffects();
        initBackgroundParticles();
        initNavigationHighlight();
        
        // Optional: Uncomment for typing effect
        // initTypingEffect();
        
        console.log('🚀 Neonfolio Portfolio Loaded Successfully!');
    }
    
    // Start the show
    init();
    
    // Performance optimization: Throttle scroll events
    let ticking = false;
    function requestTick() {
        if (!ticking) {
            requestAnimationFrame(updateAnimations);
            ticking = true;
        }
    }
    
    function updateAnimations() {
        updateParallax();
        ticking = false;
    }
    
    // Replace the direct scroll listener with throttled version
    window.removeEventListener('scroll', handleScroll);
    window.addEventListener('scroll', requestTick);
});

// Additional utility functions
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

// Smooth reveal animations
function revealOnScroll() {
    const reveals = document.querySelectorAll('.animate-on-scroll:not(.in-view)');
    
    reveals.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < window.innerHeight - elementVisible) {
            element.classList.add('in-view');
        }
    });
}

// Add reveal on scroll as backup
window.addEventListener('scroll', debounce(revealOnScroll, 10));