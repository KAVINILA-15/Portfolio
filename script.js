document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================================================
    // 1. Initialize Lucide Icons
    // ==========================================================================
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    // ==========================================================================
    // 2. Sticky Header Styling on Scroll
    // ==========================================================================
    const header = document.querySelector('.header');
    const handleScroll = () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Trigger immediately in case page is loaded scrolled down

    // ==========================================================================
    // 3. Mobile Navigation Drawer Mechanics
    // ==========================================================================
    const mobileToggle = document.getElementById('mobile-toggle');
    const mobileClose = document.getElementById('mobile-close');
    const mobileDrawer = document.getElementById('mobile-drawer');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    const openDrawer = () => {
        mobileDrawer.classList.add('open');
        document.body.style.overflow = 'hidden'; // Stop background scrolling
    };

    const closeDrawer = () => {
        mobileDrawer.classList.remove('open');
        document.body.style.overflow = ''; // Restore scrolling
    };

    if (mobileToggle) mobileToggle.addEventListener('click', openDrawer);
    if (mobileClose) mobileClose.addEventListener('click', closeDrawer);

    // Close drawer when clicking navigation link
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            closeDrawer();
        });
    });

    // Close drawer when clicking outside content area
    document.addEventListener('click', (e) => {
        if (mobileDrawer.classList.contains('open') && 
            !mobileDrawer.contains(e.target) && 
            !mobileToggle.contains(e.target)) {
            closeDrawer();
        }
    });

    // ==========================================================================
    // 4. Scroll Reveal Animations (Intersection Observer)
    // ==========================================================================
    const revealElements = document.querySelectorAll('.scroll-reveal');
    
    const revealCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                // Once revealed, no need to observe it again
                observer.unobserve(entry.target);
            }
        });
    };

    const revealObserver = new IntersectionObserver(revealCallback, {
        root: null, // viewport
        threshold: 0.15, // trigger when 15% visible
        rootMargin: '0px 0px -50px 0px' // adjust bottom margin
    });

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

    // ==========================================================================
    // 5. Active Navigation Link Scroll Tracker
    // ==========================================================================
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    const trackActiveLink = () => {
        const scrollPosition = window.scrollY + 120; // Offset for header height

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
        
        // Edge case: if we are at the top, activate the first link
        if (window.scrollY < 100) {
            navLinks.forEach(link => link.classList.remove('active'));
            if (navLinks.length > 0) navLinks[0].classList.add('active');
        }
    };

    window.addEventListener('scroll', trackActiveLink);
    trackActiveLink();

    // ==========================================================================
    // 6. Interactive Contact Form Validation & Mock Submission
    // ==========================================================================
    const contactForm = document.getElementById('contact-form');
    const formMessage = document.getElementById('form-message');
    const submitBtn = contactForm ? contactForm.querySelector('.submit-btn') : null;

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Inputs
            const nameInput = document.getElementById('name');
            const emailInput = document.getElementById('email');
            const subjectInput = document.getElementById('subject');
            const messageInput = document.getElementById('message');

            // Simple client-side validation
            if (!nameInput.value.trim() || !emailInput.value.trim() || !subjectInput.value.trim() || !messageInput.value.trim()) {
                showFormMessage('Please fill out all fields.', 'error');
                return;
            }

            if (!validateEmail(emailInput.value)) {
                showFormMessage('Please enter a valid email address.', 'error');
                return;
            }

            // Mock submission state
            setSubmitState(true);

            // Simulate server network latency
            setTimeout(() => {
                setSubmitState(false);
                showFormMessage('Thank you, Kavinila will get back to you shortly!', 'success');
                contactForm.reset();
            }, 1800);
        });
    }

    const validateEmail = (email) => {
        const re = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        return re.test(String(email).toLowerCase());
    };

    const showFormMessage = (msg, type) => {
        formMessage.textContent = msg;
        formMessage.className = 'form-message ' + type;
        
        // Automatically hide notification after 5 seconds if successful
        if (type === 'success') {
            setTimeout(() => {
                formMessage.style.display = 'none';
            }, 5000);
        }
    };

    const setSubmitState = (isLoading) => {
        if (!submitBtn) return;

        if (isLoading) {
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i data-lucide="loader" class="spin"></i> Sending...';
            if (typeof lucide !== 'undefined') lucide.createIcons(); // refresh loader icon
        } else {
            submitBtn.disabled = false;
            submitBtn.innerHTML = '<i data-lucide="send"></i> Send Message';
            if (typeof lucide !== 'undefined') lucide.createIcons();
        }
    };
});
