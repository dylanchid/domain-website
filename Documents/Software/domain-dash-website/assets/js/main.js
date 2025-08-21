// Domain Dash Website - Main JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Load all components
    loadComponents();
    
    // Initialize features
    initSmoothScrolling();
    initMobileMenu();
    initCopyToClipboard();
    initScrollAnimations();
    initHeaderScroll();
    initPerformanceMetrics();
    initThemeToggle();
});

// Component Loading System
async function loadComponents() {
    const components = [
        { id: 'header-component', file: 'components/header.html' },
        { id: 'features-component', file: 'components/features.html' },
        { id: 'installation-component', file: 'components/installation.html' },
        { id: 'demo-component', file: 'components/demo.html' },
        { id: 'footer-component', file: 'components/footer.html' }
    ];

    for (const component of components) {
        try {
            const response = await fetch(component.file);
            if (response.ok) {
                const html = await response.text();
                const element = document.getElementById(component.id);
                if (element) {
                    element.innerHTML = html;
                }
            }
        } catch (error) {
            console.warn(`Failed to load component: ${component.file}`, error);
        }
    }
}

// Smooth Scrolling
function initSmoothScrolling() {
    document.addEventListener('click', function(e) {
        const target = e.target.closest('a[href^="#"]');
        if (target) {
            e.preventDefault();
            const id = target.getAttribute('href').substring(1);
            const element = document.getElementById(id);
            if (element) {
                element.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
}

// Mobile Menu
function initMobileMenu() {
    document.addEventListener('click', function(e) {
        const toggle = e.target.closest('.mobile-menu-toggle');
        if (toggle) {
            const nav = toggle.closest('nav');
            const navLinks = nav.querySelector('.nav-links');
            if (navLinks) {
                navLinks.classList.toggle('active');
                toggle.classList.toggle('active');
            }
        }
    });
}

// Copy to Clipboard Functionality
function initCopyToClipboard() {
    // Add copy functionality for code blocks
    document.addEventListener('click', function(e) {
        const codeBlock = e.target.closest('.code-block');
        if (codeBlock && codeBlock.hasAttribute('onclick')) {
            // Extract command from onclick attribute or text content
            const command = codeBlock.textContent.trim().replace('Click to copy', '');
            copyToClipboard(command);
        }
    });
}

// Copy to clipboard function
function copyToClipboard(text) {
    if (navigator.clipboard) {
        navigator.clipboard.writeText(text).then(() => {
            showCopySuccess();
        }).catch(err => {
            console.error('Failed to copy: ', err);
            fallbackCopyTextToClipboard(text);
        });
    } else {
        fallbackCopyTextToClipboard(text);
    }
}

// Fallback copy method
function fallbackCopyTextToClipboard(text) {
    const textArea = document.createElement("textarea");
    textArea.value = text;
    textArea.style.top = "0";
    textArea.style.left = "0";
    textArea.style.position = "fixed";
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    
    try {
        document.execCommand('copy');
        showCopySuccess();
    } catch (err) {
        console.error('Fallback: Oops, unable to copy', err);
    }
    
    document.body.removeChild(textArea);
}

// Show copy success notification
function showCopySuccess() {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'copy-notification';
    notification.textContent = 'Copied to clipboard!';
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #00d4ff, #0099cc);
        color: #000;
        padding: 12px 20px;
        border-radius: 8px;
        font-weight: 600;
        z-index: 10000;
        animation: slideInRight 0.3s ease-out;
    `;
    
    document.body.appendChild(notification);
    
    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-out';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Copy all installation commands
function copyAllCommands() {
    const commands = [
        'npm install -g domain-dash-cli',
        'domain-dash --version',
        'domain-dash add mycompany -e .com,.org,.io,.net',
        'domain-dash add startupname -e .com,.ai',
        'domain-dash check',
        'domain-dash dashboard',
        'domain-dash watch --interval 5 --notify',
        'domain-dash export --format csv --output domains.csv'
    ];
    
    const allCommands = commands.join('\n');
    copyToClipboard(allCommands);
}

// Scroll Animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // Observe all animatable elements
    const animateElements = document.querySelectorAll('.feature-card, .install-step, .demo-feature');
    animateElements.forEach(el => observer.observe(el));
}

// Header Scroll Effect
function initHeaderScroll() {
    let lastScroll = 0;
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        const header = document.querySelector('header');
        
        if (!header) return;
        
        if (currentScroll <= 0) {
            header.classList.remove('scroll-up');
            return;
        }
        
        if (currentScroll > lastScroll && !header.classList.contains('scroll-down')) {
            // Scrolling down
            header.classList.remove('scroll-up');
            header.classList.add('scroll-down');
        } else if (currentScroll < lastScroll && header.classList.contains('scroll-down')) {
            // Scrolling up
            header.classList.remove('scroll-down');
            header.classList.add('scroll-up');
        }
        
        lastScroll = currentScroll;
    });
}

// Analytics and Performance
function trackEvent(eventName, properties = {}) {
    // Add your analytics tracking here
    console.log('Event tracked:', eventName, properties);
}

// Performance monitoring
function measurePerformance() {
    if ('performance' in window) {
        window.addEventListener('load', () => {
            setTimeout(() => {
                const perfData = performance.getEntriesByType('navigation')[0];
                if (perfData) {
                    trackEvent('page_load_performance', {
                        loadTime: perfData.loadEventEnd - perfData.loadEventStart,
                        domContentLoaded: perfData.domContentLoadedEventEnd - perfData.domContentLoadedEventStart,
                        firstPaint: performance.getEntriesByType('paint')[0]?.startTime || 0
                    });
                }
            }, 1000);
        });
    }
}

// Initialize performance monitoring
measurePerformance();

// Add CSS animations for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    .mobile-menu-toggle {
        display: none;
        flex-direction: column;
        width: 30px;
        height: 24px;
        background: none;
        border: none;
        cursor: pointer;
        padding: 0;
    }
    
    .mobile-menu-toggle span {
        width: 100%;
        height: 3px;
        background: #fff;
        margin: 3px 0;
        transition: all 0.3s ease;
        border-radius: 2px;
    }
    
    .mobile-menu-toggle.active span:nth-child(1) {
        transform: rotate(45deg) translate(8px, 8px);
    }
    
    .mobile-menu-toggle.active span:nth-child(2) {
        opacity: 0;
    }
    
    .mobile-menu-toggle.active span:nth-child(3) {
        transform: rotate(-45deg) translate(8px, -8px);
    }
    
    @media (max-width: 768px) {
        .mobile-menu-toggle {
            display: flex;
        }
        
        .nav-links {
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            background: rgba(10, 10, 10, 0.98);
            backdrop-filter: blur(20px);
            flex-direction: column;
            padding: 20px;
            transform: translateY(-100%);
            opacity: 0;
            visibility: hidden;
            transition: all 0.3s ease;
        }
        
        .nav-links.active {
            transform: translateY(0);
            opacity: 1;
            visibility: visible;
        }
        
        .nav-links li {
            margin: 10px 0;
        }
    }
    
    .header.scroll-down {
        transform: translateY(-100%);
    }
    
    .header.scroll-up {
        transform: translateY(0);
    }
`;
document.head.appendChild(style);

// Export functions for global use
window.copyToClipboard = copyToClipboard;

// Performance Metrics
function initPerformanceMetrics() {
    // Track page load performance
    window.addEventListener('load', function() {
        const perfData = performance.getEntriesByType('navigation')[0];
        const loadTime = Math.round(perfData.loadEventEnd - perfData.loadEventStart);
        
        // Add subtle performance indicator
        if (loadTime > 0) {
            const perfIndicator = document.createElement('div');
            perfIndicator.innerHTML = `⚡ Loaded in ${loadTime}ms`;
            perfIndicator.style.cssText = `
                position: fixed;
                bottom: 20px;
                right: 20px;
                background: rgba(0, 212, 255, 0.1);
                border: 1px solid rgba(0, 212, 255, 0.3);
                color: var(--primary-blue);
                padding: 8px 12px;
                border-radius: 6px;
                font-size: 12px;
                font-family: var(--font-mono);
                z-index: 1000;
                opacity: 0;
                transition: opacity 0.3s ease;
                pointer-events: none;
            `;
            
            document.body.appendChild(perfIndicator);
            
            // Show briefly then fade out
            setTimeout(() => perfIndicator.style.opacity = '1', 100);
            setTimeout(() => perfIndicator.style.opacity = '0', 3000);
            setTimeout(() => document.body.removeChild(perfIndicator), 3500);
        }
    });
}

// Theme Toggle (for future enhancement)
function initThemeToggle() {
    // Add theme toggle button to header (hidden by default)
    const themeToggle = document.createElement('button');
    themeToggle.innerHTML = '🌙';
    themeToggle.className = 'theme-toggle';
    themeToggle.style.cssText = `
        display: none; /* Hidden for now */
        background: none;
        border: none;
        color: var(--text-white);
        font-size: 20px;
        cursor: pointer;
        padding: 8px;
        border-radius: 6px;
        transition: all 0.3s ease;
    `;
    
    themeToggle.addEventListener('click', function() {
        document.body.classList.toggle('light-theme');
        themeToggle.innerHTML = document.body.classList.contains('light-theme') ? '☀️' : '🌙';
    });
    
    // Add to nav (when header is loaded)
    setTimeout(() => {
        const nav = document.querySelector('nav');
        if (nav) {
            nav.appendChild(themeToggle);
        }
    }, 100);
}

// Enhanced scroll animations with intersection observer
function initEnhancedAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in-view');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    // Observe all feature cards and sections
    const animatedElements = document.querySelectorAll('.feature-card, .install-step, .demo-feature');
    animatedElements.forEach(el => observer.observe(el));
}

// Initialize enhanced animations when components are loaded
setTimeout(initEnhancedAnimations, 500);
window.copyAllCommands = copyAllCommands;
window.trackEvent = trackEvent;