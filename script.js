// Dark Mode Toggle
const themeToggle = document.getElementById('theme-toggle');
const themeIcon = themeToggle.querySelector('i');

// Check for saved theme preference
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
    document.body.classList.add('dark-mode');
    themeIcon.classList.remove('fa-moon');
    themeIcon.classList.add('fa-sun');
}

themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    
    if (document.body.classList.contains('dark-mode')) {
        localStorage.setItem('theme', 'dark');
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
    } else {
        localStorage.setItem('theme', 'light');
        themeIcon.classList.remove('fa-sun');
        themeIcon.classList.add('fa-moon');
    }
});

// Language Selector
const languageSelect = document.getElementById('language-select');
languageSelect.addEventListener('change', (e) => {
    const selectedLanguage = e.target.value;
    // In a real application, this would change the site language
    alert(`Language changed to: ${selectedLanguage}`);
    // Typically you would redirect to a language-specific version or load translations
});

// Mobile Menu Toggle
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const nav = document.querySelector('nav');

mobileMenuBtn.addEventListener('click', () => {
    nav.classList.toggle('active');
});

// Live Chat Toggle
const chatToggle = document.getElementById('chat-toggle');
const chatWindow = document.querySelector('.chat-window');
const chatClose = document.querySelector('.chat-close');

chatToggle.addEventListener('click', () => {
    chatWindow.classList.toggle('active');
});

chatClose.addEventListener('click', () => {
    chatWindow.classList.remove('active');
});

// Chat Functionality
const chatInput = document.querySelector('.chat-input input');
const chatSend = document.querySelector('.chat-input button');
const chatBody = document.querySelector('.chat-body');

chatSend.addEventListener('click', sendMessage);
chatInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        sendMessage();
    }
});

function sendMessage() {
    const message = chatInput.value.trim();
    if (message) {
        // Add user message
        addMessage(message, 'user');
        chatInput.value = '';
        
        // Simulate bot response after a short delay
        setTimeout(() => {
            // Simple response logic
            let response;
            if (message.toLowerCase().includes('appointment')) {
                response = "To book an appointment, please visit our appointments page or call us at +123 456 7890.";
            } else if (message.toLowerCase().includes('emergency')) {
                response = "For emergencies, please call our emergency department immediately at +123 456 7890.";
            } else if (message.toLowerCase().includes('hour') || message.toLowerCase().includes('time')) {
                response = "Our hospital is open 24/7. The emergency department is always available.";
            } else {
                response = "Thank you for your message. How can we assist you today?";
            }
            
            addMessage(response, 'bot');
        }, 1000);
    }
}

function addMessage(text, sender) {
    const messageDiv = document.createElement('div');
    messageDiv.classList.add('chat-message', sender);
    messageDiv.innerHTML = `<p>${text}</p>`;
    chatBody.appendChild(messageDiv);
    chatBody.scrollTop = chatBody.scrollHeight;
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Animation on scroll
function animateOnScroll() {
    const elements = document.querySelectorAll('.feature-card, .department-card');
    
    elements.forEach(element => {
        const position = element.getBoundingClientRect();
        
        // If element is in viewport
        if (position.top < window.innerHeight - 100) {
            element.style.opacity = 1;
            element.style.transform = 'translateY(0)';
        }
    });
}

// Initialize elements for animation
document.querySelectorAll('.feature-card, .department-card').forEach(element => {
    element.style.opacity = 0;
    element.style.transform = 'translateY(20px)';
    element.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
});

// Listen for scroll events
window.addEventListener('scroll', animateOnScroll);
// Initial check in case elements are already in view
window.addEventListener('load', animateOnScroll);

// Departments Page Filter (if on departments page)
if (window.location.pathname.includes('departments.html')) {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const departmentCards = document.querySelectorAll('.department-card');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            button.classList.add('active');
            
            const filterValue = button.getAttribute('data-filter');
            
            // Filter departments
            departmentCards.forEach(card => {
                if (filterValue === 'all') {
                    card.style.display = 'block';
                } else {
                    if (card.getAttribute('data-category') === filterValue) {
                        card.style.display = 'block';
                    } else {
                        card.style.display = 'none';
                    }
                }
            });
        });
    });
}

// Doctors Page Filter (if on doctors page)
if (window.location.pathname.includes('doctors.html')) {
    const doctorFilters = document.querySelectorAll('.doctor-filter');
    const doctorCards = document.querySelectorAll('.doctor-card');
    
    doctorFilters.forEach(filter => {
        filter.addEventListener('change', () => {
            const departmentValue = document.getElementById('department-filter').value;
            const availabilityValue = document.getElementById('availability-filter').value;
            
            doctorCards.forEach(card => {
                const cardDepartment = card.getAttribute('data-department');
                const cardAvailability = card.getAttribute('data-availability');
                
                if ((departmentValue === 'all' || cardDepartment === departmentValue) &&
                    (availabilityValue === 'all' || cardAvailability === availabilityValue)) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
}

// Services Accordion (if on services page)
if (window.location.pathname.includes('services.html')) {
    const accordionHeaders = document.querySelectorAll('.accordion-header');
    
    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            header.classList.toggle('active');
            const content = header.nextElementSibling;
            content.classList.toggle('active');
        });
    });
}

// Appointment Form Validation (if on appointments page)
if (window.location.pathname.includes('appointments.html')) {
    const appointmentForm = document.getElementById('appointment-form');
    
    appointmentForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Basic validation
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const phone = document.getElementById('phone').value;
        const department = document.getElementById('department').value;
        const doctor = document.getElementById('doctor').value;
        const date = document.getElementById('date').value;
        const time = document.getElementById('time').value;
        
        if (!name || !email || !phone || !department || !doctor || !date || !time) {
            alert('Please fill in all required fields.');
            return;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert('Please enter a valid email address.');
            return;
        }
        
        // Phone validation
        const phoneRegex = /^[0-9]{10,15}$/;
        if (!phoneRegex.test(phone)) {
            alert('Please enter a valid phone number.');
            return;
        }
        
        // If all validation passes
        alert('Appointment booked successfully! We will confirm your appointment via email.');
        appointmentForm.reset();
    });
}

// Patient Portal Tabs (if on portal page)
if (window.location.pathname.includes('portal.html')) {
    const portalTabs = document.querySelectorAll('.portal-tab');
    
    portalTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Remove active class from all tabs
            portalTabs.forEach(t => t.classList.remove('active'));
            // Add active class to clicked tab
            tab.classList.add('active');
            
            // Show corresponding content
            const tabId = tab.getAttribute('data-tab');
            const contents = document.querySelectorAll('.portal-content');
            
            contents.forEach(content => {
                content.classList.remove('active');
                if (content.getAttribute('data-content') === tabId) {
                    content.classList.add('active');
                }
            });
        });
    });
}

// Results Form (if on portal page)
if (window.location.pathname.includes('portal.html')) {
    const resultsForm = document.getElementById('results-form');
    
    resultsForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const patientId = document.getElementById('patient-id').value;
        const dob = document.getElementById('dob').value;
        
        if (!patientId || !dob) {
            alert('Please enter your Patient ID and Date of Birth.');
            return;
        }
        
        // Simulate fetching results
        alert('Results retrieved successfully. Please check your email for the details.');
        resultsForm.reset();
    });
}

// News Page Filter (if on news page)
if (window.location.pathname.includes('news.html')) {
    const newsFilters = document.querySelectorAll('.news-filter');
    const newsCards = document.querySelectorAll('.news-card');
    
    newsFilters.forEach(filter => {
        filter.addEventListener('change', () => {
            const categoryValue = document.getElementById('category-filter').value;
            const yearValue = document.getElementById('year-filter').value;
            
            newsCards.forEach(card => {
                const cardCategory = card.getAttribute('data-category');
                const cardYear = card.getAttribute('data-year');
                
                if ((categoryValue === 'all' || cardCategory === categoryValue) &&
                    (yearValue === 'all' || cardYear === yearValue)) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
}

// Contact Form Validation (if on contact page)
if (window.location.pathname.includes('contact.html')) {
    const contactForm = document.getElementById('contact-form');
    
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('contact-name').value;
        const email = document.getElementById('contact-email').value;
        const subject = document.getElementById('subject').value;
        const message = document.getElementById('message').value;
        
        if (!name || !email || !subject || !message) {
            alert('Please fill in all required fields.');
            return;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert('Please enter a valid email address.');
            return;
        }
        
        // If all validation passes
        alert('Thank you for your message. We will get back to you soon!');
        contactForm.reset();
    });
}