// Header scroll effect
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Counter Animation Function
function animateCounter(element, target, suffix = '', duration = 2000) {
    const start = 0;
    const increment = target / (duration / 16); // 60fps
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target + suffix;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current) + suffix;
        }
    }, 16);
}

// Intersection Observer for fade-in animations and counter animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            
            // Trigger counter animation for stats
            if (entry.target.classList.contains('stats-grid')) {
                const statNumbers = entry.target.querySelectorAll('.stat-number');
                
                // Animate each stat
                if (statNumbers[0] && !statNumbers[0].classList.contains('animated')) {
                    animateCounter(statNumbers[0], 2000, '+');
                    statNumbers[0].classList.add('animated');
                }
                if (statNumbers[1] && !statNumbers[1].classList.contains('animated')) {
                    animateCounter(statNumbers[1], 95, '%');
                    statNumbers[1].classList.add('animated');
                }
                if (statNumbers[2] && !statNumbers[2].classList.contains('animated')) {
                    animateCounter(statNumbers[2], 15, '+');
                    statNumbers[2].classList.add('animated');
                }
                if (statNumbers[3] && !statNumbers[3].classList.contains('animated')) {
                    animateCounter(statNumbers[3], 25, '');
                    statNumbers[3].classList.add('animated');
                }
            }
        }
    });
}, observerOptions);

document.querySelectorAll('.fade-in').forEach(el => {
    observer.observe(el);
});

// FAQ Toggle
function toggleFAQ(button) {
    const faqItem = button.parentElement;
    const isActive = faqItem.classList.contains('active');
    
    // Close all FAQs
    document.querySelectorAll('.faq-item').forEach(item => {
        item.classList.remove('active');
    });
    
    // Open clicked FAQ if it wasn't active
    if (!isActive) {
        faqItem.classList.add('active');
    }
}

// Form submission
document.getElementById('admissionForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('studentName').value;
    const phone = document.getElementById('phone').value;
    const studentClass = document.getElementById('class').value;
    const course = document.getElementById('course').value;
    
    // Create WhatsApp message
    const message = `Hello Excel Academy!

I would like to get admission details for:

Student Name: ${name}
Phone: ${phone}
Current Class: ${studentClass}
Course Interested: ${course}

Please share the admission details and fee structure.`;
    
    // WhatsApp URL with pre-filled message
    const whatsappNumber = '919876543210'; // Replace with your actual WhatsApp number
    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    
    // Open WhatsApp
    window.open(whatsappURL, '_blank');
    
    // Reset form
    this.reset();
});

// Scroll to form function
function scrollToForm() {
    document.getElementById('enquiry-form').scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
    });
}

// Floating WhatsApp button
function openWhatsApp() {
    const whatsappNumber = '919876543210'; // Replace with your actual WhatsApp number
    const message = 'Hello! I would like to know more about the courses at Excel Academy.';
    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappURL, '_blank');
}