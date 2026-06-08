document.addEventListener('DOMContentLoaded', () => {
    // Sticky Header
    const header = document.querySelector('.site-header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Mobile Navigation Toggle
    const menuToggle = document.getElementById('menuToggle');
    const mainNav = document.getElementById('mainNav');
    
    if (menuToggle && mainNav) {
        menuToggle.addEventListener('click', () => {
            mainNav.classList.toggle('active');
            const isExpanded = mainNav.classList.contains('active');
            menuToggle.setAttribute('aria-expanded', isExpanded);
        });

        // Close menu when clicking a link
        const navLinks = mainNav.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                mainNav.classList.remove('active');
                menuToggle.setAttribute('aria-expanded', 'false');
            });
        });
    }

    // Accordion Functionality
    const accordions = document.querySelectorAll('.accordion-header');
    
    accordions.forEach(acc => {
        acc.addEventListener('click', function() {
            // Toggle active class
            const item = this.parentElement;
            item.classList.toggle('active');
            
            // Toggle ARIA expanded
            const isExpanded = item.classList.contains('active');
            this.setAttribute('aria-expanded', isExpanded);
            
            // Toggle content max-height and hidden attribute
            const content = this.nextElementSibling;
            if (isExpanded) {
                content.removeAttribute('hidden');
                content.style.maxHeight = content.scrollHeight + "px";
            } else {
                content.style.maxHeight = null;
                // Wait for transition to finish before hiding
                setTimeout(() => {
                    if (!item.classList.contains('active')) {
                        content.setAttribute('hidden', '');
                    }
                }, 300);
            }
        });
    });

    // Animated Counters with Intersection Observer
    const counters = document.querySelectorAll('.counter-number');
    const speed = 100; // The lower the slower

    const animateCounters = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const updateCount = () => {
                    const target = +counter.getAttribute('data-target');
                    const count = +counter.innerText;
                    
                    const inc = target / speed;

                    if (count < target) {
                        counter.innerText = Math.ceil(count + inc);
                        setTimeout(updateCount, 20);
                    } else {
                        counter.innerText = target;
                    }
                };

                updateCount();
                observer.unobserve(counter);
            }
        });
    };

    const counterObserver = new IntersectionObserver(animateCounters, {
        threshold: 0.5
    });

    counters.forEach(counter => {
        counterObserver.observe(counter);
    });

    // Showcase Reveal Animation
    const showcaseContent = document.querySelector('.showcase-content');
    if (showcaseContent) {
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('reveal');
                    revealObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.3
        });
        revealObserver.observe(showcaseContent);
    }

    // Property Cards Reveal Animation
    const propertyCards = document.querySelectorAll('.property-card');
    if (propertyCards.length > 0) {
        const cardObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.classList.add('revealed');
                    }, index * 100); // Staggered reveal
                    cardObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1
        });
        propertyCards.forEach(card => cardObserver.observe(card));
    }

    // Lead Form Submission Handler
    const contactForm = document.getElementById('contactForm');
    const formSuccessMessage = document.getElementById('formSuccessMessage');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formErrorMessage = document.getElementById('formErrorMessage');
            const requiredInputs = contactForm.querySelectorAll('[required]');
            let isValid = true;
            
            // Validate required fields
            requiredInputs.forEach(input => {
                if (!input.value.trim()) {
                    isValid = false;
                    input.style.borderColor = '#d32f2f'; // Highlight error
                } else {
                    input.style.borderColor = 'var(--color-border)'; // Reset
                }
            });

            if (!isValid) {
                if (formErrorMessage) formErrorMessage.style.display = 'block';
                if (formSuccessMessage) formSuccessMessage.style.display = 'none';
                return; // Stop submission
            }
            
            // If valid, hide error and show success
            if (formErrorMessage) formErrorMessage.style.display = 'none';
            if (formSuccessMessage) {
                formSuccessMessage.style.display = 'block';
            }
            
            // Reset form fields
            contactForm.reset();
            requiredInputs.forEach(input => input.style.borderColor = 'var(--color-border)');
            
            // Hide success message after 5 seconds
            setTimeout(() => {
                if (formSuccessMessage) {
                    formSuccessMessage.style.display = 'none';
                }
            }, 5000);
        });
    }
});
