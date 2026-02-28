// ================================
// Language Switching System
// ================================
let currentLanguage = 'sv'; // Default to Swedish

const languageToggle = document.getElementById('languageToggle');

// Language switch handler
languageToggle.addEventListener('click', () => {
    currentLanguage = currentLanguage === 'sv' ? 'en' : 'sv';
    updateLanguage();
});

function updateLanguage() {
    // Update all elements with data-sv and data-en attributes
    const elements = document.querySelectorAll('[data-sv][data-en]');
    
    elements.forEach(element => {
        const text = element.getAttribute(`data-${currentLanguage}`);
        
        // Handle different element types
        if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
            element.placeholder = text;
        } else {
            element.textContent = text;
        }
    });
    
    // Update language toggle button
    if (currentLanguage === 'sv') {
        languageToggle.innerHTML = '<span class="flag">🇬🇧</span><span class="lang-text">EN</span>';
    } else {
        languageToggle.innerHTML = '<span class="flag">🇸🇪</span><span class="lang-text">SV</span>';
    }
    
    // Update HTML lang attribute
    document.documentElement.lang = currentLanguage;
    
    // Update form messages if they're showing
    const formMessage = document.getElementById('formMessage');
    if (formMessage.classList.contains('success') || formMessage.classList.contains('error')) {
        formMessage.style.display = 'none';
    }
}

// ================================
// Mobile Menu Toggle
// ================================
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const navMenu = document.getElementById('navMenu');

mobileMenuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// ================================
// Smooth Scrolling
// ================================
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        const navbarHeight = document.getElementById('navbar').offsetHeight;
        
        window.scrollTo({
            top: targetSection.offsetTop - navbarHeight,
            behavior: 'smooth'
        });
    });
});

// ================================
// Navbar Scroll Effect
// ================================
const navbar = document.getElementById('navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.2)';
    } else {
        navbar.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
    }
    
    lastScroll = currentScroll;
});

// ================================
// Contact Form Handling
// ================================
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

// Form messages in both languages
const messages = {
    sv: {
        fillRequired: 'Vänligen fyll i alla obligatoriska fält.',
        invalidEmail: 'Vänligen ange en giltig e-postadress.',
        sending: 'Skickar...',
        success: 'Tack! Ditt meddelande har skickats. Vi kontaktar dig snart.',
        error: 'Något gick fel. Vänligen försök igen senare.',
        sendMessage: 'Skicka Meddelande'
    },
    en: {
        fillRequired: 'Please fill in all required fields.',
        invalidEmail: 'Please enter a valid email address.',
        sending: 'Sending...',
        success: 'Thank you! Your message has been sent successfully. We\'ll get back to you soon.',
        error: 'Oops! Something went wrong. Please try again later.',
        sendMessage: 'Send Message'
    }
};

contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(contactForm);
    const data = {
        name: formData.get('name'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        message: formData.get('message')
    };
    
    // Basic validation
    if (!data.name || !data.email || !data.message) {
        showMessage(messages[currentLanguage].fillRequired, 'error');
        return;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
        showMessage(messages[currentLanguage].invalidEmail, 'error');
        return;
    }
    
    // Simulate form submission
    try {
        // Show loading state
        const submitButton = contactForm.querySelector('button[type="submit"]');
        submitButton.disabled = true;
        submitButton.textContent = messages[currentLanguage].sending;
        
        // Simulate API call delay
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        // Show success message
        showMessage(messages[currentLanguage].success, 'success');
        
        // Reset form
        contactForm.reset();
        
        // Reset button
        submitButton.disabled = false;
        submitButton.textContent = messages[currentLanguage].sendMessage;
        
        // Log form data (in production, this would be sent to your server)
        console.log('Form submitted with data:', data);
        
    } catch (error) {
        showMessage(messages[currentLanguage].error, 'error');
        
        // Reset button
        const submitButton = contactForm.querySelector('button[type="submit"]');
        submitButton.disabled = false;
        submitButton.textContent = messages[currentLanguage].sendMessage;
    }
});

// Function to show form messages
function showMessage(message, type) {
    formMessage.textContent = message;
    formMessage.className = `form-message ${type}`;
    
    // Auto-hide message after 5 seconds
    setTimeout(() => {
        formMessage.className = 'form-message';
        formMessage.textContent = '';
    }, 5000);
}

// ================================
// Scroll Animations
// ================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all section elements
document.addEventListener('DOMContentLoaded', () => {
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });
});

// ================================
// Active Navigation Highlighting
// ================================
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');
    const navbarHeight = navbar.offsetHeight;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop - navbarHeight - 10;
        const sectionHeight = section.clientHeight;
        
        if (window.pageYOffset >= sectionTop && window.pageYOffset < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});
