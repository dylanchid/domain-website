// Terminal Demo Animation

class TerminalDemo {
    constructor() {
        this.isRunning = false;
        this.currentStep = 0;
        this.typeSpeed = 50;
        this.pauseSpeed = 1000;
        this.commands = [
            {
                prompt: '$',
                command: 'npm install -g domain-dash-cli',
                outputs: [
                    { text: '✓ Installing Domain Dash CLI...', type: 'info', delay: 500 },
                    { text: '✓ Setting up enhanced monitoring...', type: 'info', delay: 300 },
                    { text: '✓ Initializing provider health checks...', type: 'success', delay: 300 },
                    { text: '✓ Installation complete!', type: 'success', delay: 400 }
                ]
            },
            {
                prompt: '$',
                command: 'domain-dash add mycompany -e .com,.org,.io',
                outputs: [
                    { text: '✓ Domain "mycompany" added with 3 extensions', type: 'success', delay: 600 }
                ]
            },
            {
                prompt: '$',
                command: 'domain-dash check',
                outputs: [
                    { text: '🔍 Enhanced checking with retry logic...', type: 'info', delay: 400 },
                    { text: '📊 Provider health: RDAP✓ WHOIS✓ DNS✓', type: 'info', delay: 500 },
                    { text: '✅ mycompany.com - Available (via RDAP, 156ms)', type: 'success', delay: 600 },
                    { text: '⚠️  mycompany.org - Registered (via WHOIS, 1.2s)', type: 'warning', delay: 400 },
                    { text: '✅ mycompany.io - Available (via DNS, 89ms)', type: 'success', delay: 500 },
                    { text: '🎉 Found 2 available domains!', type: 'success', delay: 600 }
                ]
            },
            {
                prompt: '$',
                command: 'domain-dash watch --interval 5',
                outputs: [
                    { text: '🚀 Starting enhanced monitoring...', type: 'info', delay: 400 },
                    { text: '📡 Real-time updates enabled', type: 'info', delay: 300 },
                    { text: '⏱️  Watching 1 domain every 5 minutes', type: 'info', delay: 500, cursor: true }
                ]
            }
        ];
    }

    async startDemo() {
        if (this.isRunning) return;
        
        this.isRunning = true;
        this.currentStep = 0;
        
        const terminal = document.getElementById('terminal-demo');
        if (!terminal) return;
        
        // Clear terminal
        terminal.innerHTML = '';
        
        // Update button states
        const startBtn = document.getElementById('demo-start-btn');
        const resetBtn = document.getElementById('demo-reset-btn');
        
        if (startBtn) startBtn.disabled = true;
        if (resetBtn) resetBtn.disabled = false;
        
        // Run demo
        for (const command of this.commands) {
            await this.executeCommand(terminal, command);
            await this.sleep(800);
        }
        
        this.isRunning = false;
        if (startBtn) startBtn.disabled = false;
    }

    async executeCommand(terminal, commandData) {
        // Create command line
        const commandLine = this.createCommandLine(commandData.prompt, commandData.command);
        terminal.appendChild(commandLine);
        
        // Type command
        await this.typeCommand(commandLine.querySelector('.command'), commandData.command);
        await this.sleep(300);
        
        // Show outputs
        for (const output of commandData.outputs) {
            await this.sleep(output.delay);
            const outputEl = this.createOutput(output.text, output.type);
            terminal.appendChild(outputEl);
            
            if (output.cursor) {
                outputEl.classList.add('typing-animation');
            }
        }
        
        // Add spacing
        terminal.appendChild(document.createElement('br'));
    }

    createCommandLine(prompt, command) {
        const line = document.createElement('div');
        line.className = 'command-line';
        
        const promptEl = document.createElement('span');
        promptEl.className = 'prompt';
        promptEl.textContent = prompt;
        
        const commandEl = document.createElement('span');
        commandEl.className = 'command';
        
        line.appendChild(promptEl);
        line.appendChild(commandEl);
        
        return line;
    }

    createOutput(text, type = 'info') {
        const output = document.createElement('div');
        output.className = `output ${type}`;
        output.textContent = text;
        return output;
    }

    async typeCommand(element, text) {
        element.textContent = '';
        for (let i = 0; i < text.length; i++) {
            element.textContent += text[i];
            await this.sleep(this.typeSpeed);
        }
    }

    sleep(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    resetDemo() {
        this.isRunning = false;
        this.currentStep = 0;
        
        const terminal = document.getElementById('terminal-demo');
        const startBtn = document.getElementById('demo-start-btn');
        const resetBtn = document.getElementById('demo-reset-btn');
        
        if (terminal) {
            terminal.innerHTML = `
                <div class="demo-intro">
                    <div class="welcome-message">
                        <h3>🚀 Welcome to Domain Dash CLI Demo</h3>
                        <p>Click "Start Demo" to see Domain Dash in action!</p>
                        <ul>
                            <li>✅ Real-time domain checking</li>
                            <li>⚡ Multi-provider validation</li>
                            <li>📊 Interactive dashboard</li>
                            <li>🔔 Smart notifications</li>
                        </ul>
                    </div>
                </div>
            `;
        }
        
        if (startBtn) startBtn.disabled = false;
        if (resetBtn) resetBtn.disabled = true;
    }
}

// Initialize terminal demo when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Wait for components to load
    setTimeout(() => {
        window.terminalDemo = new TerminalDemo();
        
        // Load initial terminal content
        loadTerminalContent();
        
        // Add demo button event listeners
        const startBtn = document.getElementById('demo-start-btn');
        const resetBtn = document.getElementById('demo-reset-btn');
        
        if (startBtn) {
            startBtn.addEventListener('click', () => window.terminalDemo.startDemo());
        }
        
        if (resetBtn) {
            resetBtn.addEventListener('click', () => window.terminalDemo.resetDemo());
            resetBtn.disabled = true;
        }
    }, 1000);
});

// Load hero terminal content
function loadTerminalContent() {
    const heroTerminal = document.getElementById('terminal-demo');
    if (!heroTerminal) return;
    
    const content = `
        <div class="command-line">
            <span class="prompt">$</span>
            <span class="command">npm install -g domain-dash-cli</span>
        </div>
        <div class="output">✓ Installing Domain Dash CLI...</div>
        <div class="output">✓ Setting up enhanced monitoring...</div>
        <div class="output">✓ Initializing provider health checks...</div>
        <br>
        <div class="command-line">
            <span class="prompt">$</span>
            <span class="command">domain-dash add mycompany -e .com,.org,.io</span>
        </div>
        <div class="output success">✓ Domain "mycompany" added with 3 extensions</div>
        <br>
        <div class="command-line">
            <span class="prompt">$</span>
            <span class="command">domain-dash check</span>
        </div>
        <div class="output">🔍 Enhanced checking with retry logic...</div>
        <div class="output">📊 Provider health: RDAP✓ WHOIS✓ DNS✓</div>
        <div class="output success">✅ mycompany.com - Available (via RDAP, 156ms)</div>
        <div class="output warning">⚠️  mycompany.org - Registered (via WHOIS, 1.2s)</div>
        <div class="output success">✅ mycompany.io - Available (via DNS, 89ms)</div>
        <div class="output">🎉 Found 2 available domains!</div>
        <br>
        <div class="command-line">
            <span class="prompt">$</span>
            <span class="command">domain-dash watch --interval 5</span>
        </div>
        <div class="output">🚀 Starting enhanced monitoring...</div>
        <div class="output">📡 Real-time updates enabled</div>
        <div class="output typing-animation">⏱️  Watching 1 domain every 5 minutes</div>
    `;
    
    heroTerminal.innerHTML = content;
}

// Advanced terminal features
class TerminalFeatures {
    static addGlowEffect(element) {
        element.style.textShadow = '0 0 10px rgba(0, 212, 255, 0.8)';
        setTimeout(() => {
            element.style.textShadow = '';
        }, 1000);
    }
    
    static addProgressBar(terminal, duration = 2000) {
        const progressContainer = document.createElement('div');
        progressContainer.className = 'progress-bar';
        
        const progressFill = document.createElement('div');
        progressFill.className = 'progress-fill';
        progressFill.style.animationDuration = `${duration}ms`;
        
        progressContainer.appendChild(progressFill);
        terminal.appendChild(progressContainer);
        
        return new Promise(resolve => {
            setTimeout(resolve, duration);
        });
    }
    
    static addTypingIndicator(terminal) {
        const indicator = document.createElement('div');
        indicator.className = 'output typing-indicator';
        indicator.innerHTML = '<span class="dot"></span><span class="dot"></span><span class="dot"></span>';
        terminal.appendChild(indicator);
        
        return indicator;
    }
    
    static removeTypingIndicator(indicator) {
        if (indicator && indicator.parentNode) {
            indicator.parentNode.removeChild(indicator);
        }
    }
}

// Export for global use
window.startDemo = () => {
    if (window.terminalDemo) {
        window.terminalDemo.startDemo();
    }
};

window.resetDemo = () => {
    if (window.terminalDemo) {
        window.terminalDemo.resetDemo();
    }
};

// Add additional CSS for demo features
const demoStyle = document.createElement('style');
demoStyle.textContent = `
    .demo-controls {
        margin-left: auto;
        display: flex;
        gap: 10px;
    }
    
    .demo-btn {
        background: rgba(0, 212, 255, 0.1);
        border: 1px solid rgba(0, 212, 255, 0.3);
        color: #00d4ff;
        padding: 6px 12px;
        border-radius: 4px;
        font-size: 12px;
        cursor: pointer;
        transition: all 0.3s ease;
        font-family: inherit;
    }
    
    .demo-btn:hover:not(:disabled) {
        background: rgba(0, 212, 255, 0.2);
        border-color: rgba(0, 212, 255, 0.5);
    }
    
    .demo-btn:disabled {
        opacity: 0.5;
        cursor: not-allowed;
    }
    
    .demo-intro {
        padding: 20px;
        text-align: center;
        color: #b0b0b0;
    }
    
    .demo-intro h3 {
        color: #00d4ff;
        margin-bottom: 15px;
        font-size: 18px;
    }
    
    .demo-intro ul {
        list-style: none;
        margin-top: 15px;
    }
    
    .demo-intro li {
        margin: 8px 0;
        font-size: 14px;
    }
    
    .demo-features {
        margin-top: 40px;
    }
    
    .demo-feature-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
        gap: 20px;
        margin-top: 30px;
    }
    
    .demo-feature {
        text-align: center;
        padding: 20px;
        background: rgba(255, 255, 255, 0.05);
        border-radius: 8px;
        border: 1px solid rgba(255, 255, 255, 0.1);
    }
    
    .demo-icon {
        font-size: 32px;
        display: block;
        margin-bottom: 15px;
    }
    
    .demo-feature h4 {
        font-size: 16px;
        margin-bottom: 10px;
        color: #fff;
    }
    
    .demo-feature p {
        font-size: 14px;
        color: #b0b0b0;
        line-height: 1.5;
    }
    
    .typing-indicator {
        display: flex;
        align-items: center;
        gap: 4px;
    }
    
    .typing-indicator .dot {
        width: 4px;
        height: 4px;
        background: #00d4ff;
        border-radius: 50%;
        animation: typingDot 1.4s infinite ease-in-out;
    }
    
    .typing-indicator .dot:nth-child(1) { animation-delay: -0.32s; }
    .typing-indicator .dot:nth-child(2) { animation-delay: -0.16s; }
    .typing-indicator .dot:nth-child(3) { animation-delay: 0s; }
    
    @keyframes typingDot {
        0%, 80%, 100% {
            transform: scale(0.8);
            opacity: 0.5;
        }
        40% {
            transform: scale(1);
            opacity: 1;
        }
    }
`;
document.head.appendChild(demoStyle);