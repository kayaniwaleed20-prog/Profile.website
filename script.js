// Main JavaScript file for GITI College Lahore website

// Global variables
let currentSlide = 0;
let totalSlides = 0;

// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function () {
    initializeWebsite();
});

// Initialize all website functionality
function initializeWebsite() {
    initializeCounters();
    initializeCourseSlider();
    initializeCourseFilters();
    initializeFormValidation();
    initializeScrollAnimations();
    initializeCountdownTimer();
    initializeActiveNavigation();
}

// Counter animation for statistics
function initializeCounters() {
    const counters = document.querySelectorAll('.counter');

    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const increment = target / 200; // Animation duration control
        let current = 0;

        const updateCounter = () => {
            if (current < target) {
                current += increment;
                counter.textContent = Math.ceil(current);
                setTimeout(updateCounter, 10);
            } else {
                counter.textContent = target;
            }
        };

        // Start counter when element is visible
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    updateCounter();
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        observer.observe(counter);
    });
}

// Course slider functionality
function initializeCourseSlider() {
    const slides = document.querySelectorAll('.course-slide');
    totalSlides = slides.length;

    if (totalSlides > 0) {
        showSlide(0);

        // Auto-play slider
        setInterval(() => {
            nextSlide();
        }, 5000);
    }
}

function showSlide(index) {
    const slides = document.querySelectorAll('.course-slide');

    slides.forEach((slide, i) => {
        if (i === index || i === (index + 1) % totalSlides || i === (index + 2) % totalSlides) {
            slide.style.display = 'block';
            slide.classList.add('fade-in-up');
        } else {
            slide.style.display = 'none';
            slide.classList.remove('fade-in-up');
        }
    });

    currentSlide = index;
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % totalSlides;
    showSlide(currentSlide);
}

function previousSlide() {
    currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
    showSlide(currentSlide);
}

// Course filtering functionality
function initializeCourseFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const courseItems = document.querySelectorAll('.course-item');

    filterButtons.forEach(button => {
        button.addEventListener('click', function () {
            const filter = this.getAttribute('data-filter');

            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');

            // Filter courses
            filterCourses(filter, courseItems);
        });
    });
}

function filterCourses(filter, courseItems) {
    courseItems.forEach(item => {
        const categories = item.getAttribute('data-category');

        if (filter === 'all' || categories.includes(filter)) {
            item.style.display = 'block';
            item.classList.remove('fade-out');
            setTimeout(() => {
                item.classList.add('fade-in-up');
            }, 100);
        } else {
            item.classList.add('fade-out');
            setTimeout(() => {
                item.style.display = 'none';
                item.classList.remove('fade-in-up');
            }, 300);
        }
    });
}

// Form validation
function initializeFormValidation() {
    const forms = document.querySelectorAll('.needs-validation');

    forms.forEach(form => {
        form.addEventListener('submit', function (event) {
            if (!form.checkValidity()) {
                event.preventDefault();
                event.stopPropagation();
            } else {
                event.preventDefault();
                handleFormSubmission(form);
            }

            form.classList.add('was-validated');
        });
    });
}

function handleFormSubmission(form) {
    // Show loading state
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Submitting...';
    submitBtn.disabled = true;

    // Simulate form submission
    setTimeout(() => {
        // Show success message
        showAlert('success', 'Application submitted successfully! We will contact you soon.');

        // Reset form
        form.reset();
        form.classList.remove('was-validated');

        // Reset button
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
    }, 2000);
}

function showAlert(type, message) {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type} alert-dismissible fade show position-fixed`;
    alertDiv.style.top = '90px';
    alertDiv.style.right = '20px';
    alertDiv.style.zIndex = '9999';
    alertDiv.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;

    document.body.appendChild(alertDiv);

    // Auto remove after 5 seconds
    setTimeout(() => {
        if (alertDiv.parentNode) {
            alertDiv.remove();
        }
    }, 5000);
}

// Scroll animations
function initializeScrollAnimations() {
    const animatedElements = document.querySelectorAll('.feature-card, .value-card, .facility-item, .team-card, .achievement-item');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('scroll-animation', 'visible');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    animatedElements.forEach(element => {
        element.classList.add('scroll-animation');
        observer.observe(element);
    });
}

// Countdown timer for admission campaign
function initializeCountdownTimer() {
    const daysEl = document.getElementById('days');
    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');

    if (daysEl && hoursEl && minutesEl && secondsEl) {
        // Set campaign end date (30 days from now)
        const campaignEndDate = new Date();
        campaignEndDate.setDate(campaignEndDate.getDate() + 30);

        function updateCountdown() {
            const now = new Date().getTime();
            const distance = campaignEndDate.getTime() - now;

            if (distance > 0) {
                const days = Math.floor(distance / (1000 * 60 * 60 * 24));
                const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
                const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
                const seconds = Math.floor((distance % (1000 * 60)) / 1000);

                daysEl.textContent = days.toString().padStart(2, '0');
                hoursEl.textContent = hours.toString().padStart(2, '0');
                minutesEl.textContent = minutes.toString().padStart(2, '0');
                secondsEl.textContent = seconds.toString().padStart(2, '0');
            } else {
                // Campaign expired
                daysEl.textContent = '00';
                hoursEl.textContent = '00';
                minutesEl.textContent = '00';
                secondsEl.textContent = '00';
            }
        }

        // Update countdown every second
        updateCountdown();
        setInterval(updateCountdown, 1000);
    }
}

// Active navigation highlighting
function initializeActiveNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const currentPath = window.location.pathname;

    navLinks.forEach(link => {
        if (link.getAttribute('href') === currentPath ||
            (currentPath === '/' && link.getAttribute('href').includes('home'))) {
            link.classList.add('active');
        }
    });
}

// Course modal functionality
document.addEventListener('DOMContentLoaded', function () {
    const courseModal = document.getElementById('courseModal');

    if (courseModal) {
        courseModal.addEventListener('show.bs.modal', function (event) {
            const button = event.relatedTarget;
            const courseName = button.getAttribute('data-course');

            updateCourseModal(courseName);
        });
    }
});

function updateCourseModal(courseName) {
    const modalTitle = document.getElementById('courseModalTitle');
    const modalBody = document.getElementById('courseModalBody');

    const courseDetails = {
        'Computer Science': {
            description: 'Our Computer Science program is designed to provide students with a comprehensive understanding of computing principles, programming languages, and software development methodologies.',
            curriculum: ['Programming Fundamentals', 'Data Structures & Algorithms', 'Database Systems', 'Software Engineering', 'Web Development', 'Mobile App Development', 'Artificial Intelligence', 'Machine Learning'],
            career: ['Software Developer', 'System Analyst', 'Data Scientist', 'IT Consultant', 'Project Manager', 'Research Scientist'],
            duration: '1 Years',
            fee: 'PKR 5000',
        },
        'Business Administration': {
            description: 'Our Business Administration program develops strategic thinking, leadership skills, and business acumen necessary for success in the global marketplace.',
            curriculum: ['Business Mathematics', 'Principles of Management', 'Marketing Management', 'Financial Management', 'Operations Management', 'Strategic Management', 'Entrepreneurship', 'International Business'],
            career: ['Business Manager', 'Marketing Executive', 'Financial Analyst', 'Operations Manager', 'Consultant', 'Entrepreneur'],
            duration: '1 Year',
            fee: 'PKR 5000',
        },
        'Electrical Engineering': {
            description: 'Our Electrical Engineering program combines theoretical knowledge with practical skills in electrical systems, electronics, and power engineering.',
            curriculum: ['Circuit Analysis', 'Electronic Devices', 'Digital Logic Design', 'Microprocessors', 'Power Systems', 'Control Systems', 'Communication Systems', 'Renewable Energy'],
            career: ['Electrical Engineer', 'Electronics Engineer', 'Power Systems Engineer', 'Control Systems Engineer', 'Telecommunications Engineer', 'Project Engineer'],
            duration: '1 Years',
            fee: 'PKR 5000',
        },
        'Mechanical Engineering': {
            description: 'Our Mechanical Engineering program focuses on design, manufacturing, and maintenance of mechanical systems with emphasis on innovation and sustainability.',
            curriculum: ['Engineering Mechanics', 'Thermodynamics', 'Fluid Mechanics', 'Machine Design', 'Manufacturing Processes', 'Heat Transfer', 'Automotive Engineering', 'Robotics'],
            career: ['Mechanical Engineer', 'Design Engineer', 'Manufacturing Engineer', 'Automotive Engineer', 'Project Manager', 'Research & Development Engineer'],
            duration: '1 Years',
            fee: 'PKR 5000',
        },
       
        'Information Technology': {
            description: 'Our IT program focuses on practical application of technology solutions, network administration, and cybersecurity in modern business environments.',
            curriculum: ['Programming Languages', 'Network Administration', 'Database Management', 'Cybersecurity', 'Cloud Computing', 'IT Project Management', 'System Analysis', 'Digital Forensics'],
            career: ['IT Specialist', 'Network Administrator', 'Cybersecurity Analyst', 'Database Administrator', 'IT Project Manager', 'Systems Analyst'],
            duration: '6 month ',
            fee: 'PKR 4500',
        }
    };

    const course = courseDetails[courseName];

    if (course) {
        modalTitle.textContent = courseName + ' - Detailed Information';

        modalBody.innerHTML = `
            <div class="course-detail-content">
                <div class="mb-4">
                    <h6 class="text-primary">Program Description</h6>
                    <p>${course.description}</p>
                </div>

                <div class="row mb-4">
                    <div class="col-md-4">
                        <h6 class="text-success">Duration</h6>
                        <p class="mb-0">${course.duration}</p>
                    </div>
                    <div class="col-md-4">
                        <h6 class="text-success">Credits</h6>
                        <p class="mb-0">${course.credits}</p>
                    </div>
                    <div class="col-md-4">
                        <h6 class="text-success">Semester Fee</h6>
                        <p class="mb-0">${course.fee}</p>
                    </div>
                </div>

                <div class="mb-4">
                    <h6 class="text-primary">Key Courses</h6>
                    <div class="row">
                        ${course.curriculum.map(subject => `
                            <div class="col-md-6 mb-2">
                                <small class="badge bg-secondary">${subject}</small>d
                            </div>
                        `).join('')}
                    </div>
                </div>

                <div class="mb-4">
                    <h6 class="text-primary">Career Opportunities</h6>
                    <div class="row">
                        ${course.career.map(career => `
                            <div class="col-md-6 mb-2">
                                <i class="fas fa-briefcase text-success me-2"></i>${career}
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        `;
    }
}

// Scroll to application form
function scrollToApplication() {
    const applicationSection = document.getElementById('applicationSection');
    if (applicationSection) {
        applicationSection.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Smooth scrolling for anchor links
document.addEventListener('DOMContentLoaded', function () {
    const anchorLinks = document.querySelectorAll('a[href^="#"]');

    anchorLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);

            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});

// Back to top button
window.addEventListener('scroll', function () {
    const scrolled = window.pageYOffset;
    const rate = scrolled * -0.5;

    // Parallax effect for hero section
    const hero = document.querySelector('.hero-section');
    if (hero) {
        hero.style.transform = `translateY(${rate}px)`;
    }

    // Show/hide back to top button
    const backToTop = document.getElementById('backToTop');
    if (backToTop) {
        if (scrolled > 300) {
            backToTop.classList.add('show');
        } else {
            backToTop.classList.remove('show');
        }
    }
});

// Add back to top button to all pages
document.addEventListener('DOMContentLoaded', function () {
    const backToTopBtn = document.createElement('button');
    backToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    backToTopBtn.id = 'backToTop';
    backToTopBtn.className = 'btn btn-primary position-fixed d-none';
    backToTopBtn.style.cssText = `
        bottom: 20px;
        right: 20px;
        z-index: 1000;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        transition: all 0.3s ease;
        opacity: 0;
    `;

    backToTopBtn.addEventListener('click', function () {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    document.body.appendChild(backToTopBtn);

    // Show/hide button on scroll
    window.addEventListener('scroll', function () {
        if (window.pageYOffset > 300) {
            backToTopBtn.classList.remove('d-none');
            backToTopBtn.style.opacity = '1';
        } else {
            backToTopBtn.style.opacity = '0';
            setTimeout(() => {
                if (window.pageYOffset <= 300) {
                    backToTopBtn.classList.add('d-none');
                }
            }, 300);
        }
    });
});

// Loading screen
window.addEventListener('load', function () {
    const loader = document.getElementById('loader');
    if (loader) {
        loader.style.opacity = '0';
        setTimeout(() => {
            loader.style.display = 'none';
        }, 500);
    }

    // Trigger animations
    document.body.classList.add('loaded');
});

// Error handling for images
document.addEventListener('DOMContentLoaded', function () {
    const images = document.querySelectorAll('img');

    images.forEach(img => {
        img.addEventListener('error', function () {
            this.style.display = 'none';
        });
    });
});

// Console welcome message
console.log(`
    ╔══════════════════════════════════════════════════════════════╗
    ║                    GITI College Lahore                        ║
    ║                 Excellence in Education                       ║
    ║                                                              ║
    ║  Website developed with modern web technologies              ║
    ║  HTML5 • CSS3 • JavaScript • Bootstrap 5 • Flask           ║
    ║                                                              ║
    ║  Contact: info@giticollege.edu.pk                           ║
    ╚══════════════════════════════════════════════════════════════╝
`);
// Main JavaScript file for GITI College Lahore website

// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function () {
    initializeWebsite();
});

// Initialize all website functionality
function initializeWebsite() {
    initializeCounters();
    initializeFormValidation();
    initializeScrollAnimations();
    initializeActiveNavigation();
}

// Counter animation for statistics
function initializeCounters() {
    const counters = document.querySelectorAll('.counter');

    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const increment = target / 200;
        let current = 0;

        const updateCounter = () => {
            if (current < target) {
                current += increment;
                counter.textContent = Math.ceil(current);
                setTimeout(updateCounter, 10);
            } else {
                counter.textContent = target;
            }
        };

        // Start counter when element is visible
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    updateCounter();
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        observer.observe(counter);
    });
}

// Form validation
function initializeFormValidation() {
    const forms = document.querySelectorAll('.needs-validation');

    forms.forEach(form => {
        form.addEventListener('submit', function (event) {
            if (!form.checkValidity()) {
                event.preventDefault();
                event.stopPropagation();
            } else {
                event.preventDefault();
                handleFormSubmission(form);
            }

            form.classList.add('was-validated');
        });
    });
}

function handleFormSubmission(form) {
    // Show loading state
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Submitting...';
    submitBtn.disabled = true;

    // Simulate form submission
    setTimeout(() => {
        // Show success message
        showAlert('success', 'Application submitted successfully! We will contact you soon.');

        // Reset form
        form.reset();
        form.classList.remove('was-validated');

        // Reset button
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
    }, 2000);
}

function showAlert(type, message) {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type} alert-dismissible fade show position-fixed`;
    alertDiv.style.top = '90px';
    alertDiv.style.right = '20px';
    alertDiv.style.zIndex = '9999';
    alertDiv.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;

    document.body.appendChild(alertDiv);

    // Auto remove after 5 seconds
    setTimeout(() => {
        if (alertDiv.parentNode) {
            alertDiv.remove();
        }
    }, 5000);
}

// Scroll animations
function initializeScrollAnimations() {
    const animatedElements = document.querySelectorAll('.feature-card, .value-card, .facility-item');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    animatedElements.forEach(element => {
        observer.observe(element);
    });
}

// Active navigation highlighting
function initializeActiveNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const currentPath = window.location.pathname;

    navLinks.forEach(link => {
        if (link.getAttribute('href') === currentPath ||
            (currentPath === '/' && link.getAttribute('href').includes('home'))) {
            link.classList.add('active');
        }
    });
}

// Back to top button
document.addEventListener('DOMContentLoaded', function () {
    const backToTopBtn = document.createElement('button');
    backToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    backToTopBtn.id = 'backToTop';
    backToTopBtn.className = 'btn btn-primary position-fixed d-none';
    backToTopBtn.style.cssText = `
        bottom: 20px;
        right: 20px;
        z-index: 1000;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        transition: all 0.3s ease;
        opacity: 0;
    `;

    backToTopBtn.addEventListener('click', function () {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    document.body.appendChild(backToTopBtn);

    // Show/hide button on scroll
    window.addEventListener('scroll', function () {
        if (window.pageYOffset > 300) {
            backToTopBtn.classList.remove('d-none');
            backToTopBtn.style.opacity = '1';
        } else {
            backToTopBtn.style.opacity = '0';
            setTimeout(() => {
                if (window.pageYOffset <= 300) {
                    backToTopBtn.classList.add('d-none');
                }
            }, 300);
        }
    });
});
