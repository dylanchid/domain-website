// Simple Analytics Tracking for Domain Dash Website
// Privacy-focused, lightweight tracking without cookies

class SimpleAnalytics {
    constructor() {
        this.sessionId = this.generateSessionId();
        this.startTime = Date.now();
        this.events = [];
        this.init();
    }

    generateSessionId() {
        return 'session-' + Math.random().toString(36).substr(2, 9) + '-' + Date.now();
    }

    init() {
        // Track page view
        this.trackEvent('page_view', {
            path: window.location.pathname,
            referrer: document.referrer,
            userAgent: navigator.userAgent.substring(0, 100), // Truncated for privacy
            timestamp: Date.now()
        });

        // Track scroll depth
        this.trackScrollDepth();
        
        // Track time on page
        this.trackTimeOnPage();
        
        // Track clicks on important elements
        this.trackClicks();
        
        // Track demo interactions
        this.trackDemoInteractions();
    }

    trackEvent(eventName, eventData = {}) {
        const event = {
            sessionId: this.sessionId,
            event: eventName,
            data: eventData,
            timestamp: Date.now()
        };

        this.events.push(event);
        
        // In a real implementation, you would send this to your analytics service
        console.log('Analytics Event:', event);
        
        // For demo purposes, store in localStorage
        this.storeLocallyForDemo(event);
    }

    storeLocallyForDemo(event) {
        try {
            const stored = JSON.parse(localStorage.getItem('domain-dash-analytics') || '[]');
            stored.push(event);
            
            // Keep only last 50 events
            if (stored.length > 50) {
                stored.splice(0, stored.length - 50);
            }
            
            localStorage.setItem('domain-dash-analytics', JSON.stringify(stored));
        } catch (e) {
            // Silently fail if localStorage is not available
        }
    }

    trackScrollDepth() {
        let maxScroll = 0;
        let scrollTimer;

        window.addEventListener('scroll', () => {
            clearTimeout(scrollTimer);
            scrollTimer = setTimeout(() => {
                const scrollPercent = Math.round((window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100);
                
                if (scrollPercent > maxScroll && scrollPercent > 0) {
                    maxScroll = scrollPercent;
                    
                    // Track scroll milestones
                    if (scrollPercent >= 25 && maxScroll < 25) {
                        this.trackEvent('scroll_depth', { depth: '25%' });
                    } else if (scrollPercent >= 50 && maxScroll < 50) {
                        this.trackEvent('scroll_depth', { depth: '50%' });
                    } else if (scrollPercent >= 75 && maxScroll < 75) {
                        this.trackEvent('scroll_depth', { depth: '75%' });
                    } else if (scrollPercent >= 90 && maxScroll < 90) {
                        this.trackEvent('scroll_depth', { depth: '90%' });
                    }
                }
            }, 100);
        });
    }

    trackTimeOnPage() {
        // Track time spent on page when user leaves
        window.addEventListener('beforeunload', () => {
            const timeSpent = Math.round((Date.now() - this.startTime) / 1000);
            this.trackEvent('time_on_page', { seconds: timeSpent });
        });

        // Track engagement at intervals
        setInterval(() => {
            const timeSpent = Math.round((Date.now() - this.startTime) / 1000);
            if (timeSpent % 30 === 0 && timeSpent > 0) { // Every 30 seconds
                this.trackEvent('engagement', { timeSpent });
            }
        }, 1000);
    }

    trackClicks() {
        // Track clicks on important elements
        document.addEventListener('click', (e) => {
            const element = e.target.closest('a, button, .btn, .code-block');
            if (element) {
                let elementType = 'unknown';
                let elementText = element.textContent?.trim().substring(0, 50) || '';
                
                if (element.tagName === 'A') {
                    elementType = 'link';
                    if (element.href) {
                        this.trackEvent('link_click', {
                            href: element.href,
                            text: elementText,
                            external: !element.href.includes(window.location.hostname)
                        });
                    }
                } else if (element.tagName === 'BUTTON' || element.classList.contains('btn')) {
                    elementType = 'button';
                    this.trackEvent('button_click', {
                        text: elementText,
                        classes: element.className
                    });
                } else if (element.classList.contains('code-block')) {
                    this.trackEvent('code_copy', {
                        code: elementText
                    });
                }
            }
        });
    }

    trackDemoInteractions() {
        // Track demo-specific interactions
        const originalStartDemo = window.startDemo;
        if (typeof originalStartDemo === 'function') {
            window.startDemo = () => {
                this.trackEvent('demo_started');
                return originalStartDemo();
            };
        }

        const originalResetDemo = window.resetDemo;
        if (typeof originalResetDemo === 'function') {
            window.resetDemo = () => {
                this.trackEvent('demo_reset');
                return originalResetDemo();
            };
        }
    }

    // Method to get analytics summary (for debugging/demo purposes)
    getAnalyticsSummary() {
        try {
            const stored = JSON.parse(localStorage.getItem('domain-dash-analytics') || '[]');
            const summary = {
                totalEvents: stored.length,
                sessions: [...new Set(stored.map(e => e.sessionId))].length,
                eventTypes: stored.reduce((acc, event) => {
                    acc[event.event] = (acc[event.event] || 0) + 1;
                    return acc;
                }, {}),
                lastActivity: stored[stored.length - 1]?.timestamp || null
            };
            return summary;
        } catch (e) {
            return { error: 'Unable to retrieve analytics data' };
        }
    }
}

// Initialize analytics when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        window.domainDashAnalytics = new SimpleAnalytics();
    });
} else {
    window.domainDashAnalytics = new SimpleAnalytics();
}

// Export for debugging
window.getAnalyticsSummary = () => window.domainDashAnalytics?.getAnalyticsSummary();
