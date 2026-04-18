// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Explore Collections button
document.querySelector('.cta-button').addEventListener('click', function() {
    document.querySelector('#products').scrollIntoView({
        behavior: 'smooth'
    });
});

// Product card interactions
document.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('click', function() {
        const productName = this.querySelector('h3').textContent;
        showNotification(`View Details: ${productName}`, 'info');
    });
});

// Newsletter subscription
document.querySelector('.subscribe-btn').addEventListener('click', function() {
    const emailInput = document.querySelector('.email-input');
    const email = emailInput.value;

    if (email && isValidEmail(email)) {
        showNotification(`Successfully subscribed with ${email}`, 'success');
        emailInput.value = '';
    } else if (email) {
        showNotification('Please enter a valid email address', 'error');
    } else {
        showNotification('Please enter your email address', 'error');
    }
});

// Email validation
function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Premium notification system
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.className = `notification notification-${type}`;
    notification.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        background: #d4af37;
        color: #0a0e27;
        padding: 16px 28px;
        border-radius: 2px;
        box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
        z-index: 1000;
        animation: slideInUpNotif 0.4s ease;
        font-weight: 600;
        letter-spacing: 0.5px;
        font-size: 0.95rem;
    `;

    if (type === 'error') {
        notification.style.background = '#e74c3c';
        notification.style.color = '#fff';
    } else if (type === 'success') {
        notification.style.background = '#2ecc71';
        notification.style.color = '#fff';
    }

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOutDownNotif 0.4s ease';
        setTimeout(() => notification.remove(), 400);
    }, 3500);
}

// Add animation styles
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInUpNotif {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }

    @keyframes slideOutDownNotif {
        from {
            opacity: 1;
            transform: translateY(0);
        }
        to {
            opacity: 0;
            transform: translateY(30px);
        }
    }
`;
document.head.appendChild(style);

// Scroll animations - fade in elements as they come into view
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, {
    threshold: 0.1
});

document.querySelectorAll('.product-card, .feature-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
    observer.observe(el);
});

// Sophisticated console message
console.log('%cMuzik', 'color: #d4af37; font-size: 24px; font-weight: 800; letter-spacing: 3px;');
console.log('%cPremium Audio Equipment for Discerning Listeners', 'color: #b0b8cc; font-size: 12px; letter-spacing: 1px;');

