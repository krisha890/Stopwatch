// Stopwatch functionality
class Stopwatch {
    constructor() {
        this.isRunning = false;
        this.startTime = 0;
        this.elapsedTime = 0;
        this.intervalId = null;
        this.lapTimes = [];
        this.lastLapTime = 0;
        
        // DOM elements
        this.hoursElement = document.getElementById('hours');
        this.minutesElement = document.getElementById('minutes');
        this.secondsElement = document.getElementById('seconds');
        this.millisecondsElement = document.getElementById('milliseconds');
        
        this.startBtn = document.getElementById('startBtn');
        this.stopBtn = document.getElementById('stopBtn');
        this.resetBtn = document.getElementById('resetBtn');
        this.lapBtn = document.getElementById('lapBtn');
        this.lapList = document.getElementById('lapList');
        
        this.initializeEventListeners();
        this.updateDisplay();
    }
    
    initializeEventListeners() {
        this.startBtn.addEventListener('click', () => this.start());
        this.stopBtn.addEventListener('click', () => this.stop());
        this.resetBtn.addEventListener('click', () => this.reset());
        this.lapBtn.addEventListener('click', () => this.lap());
        
        // Add ripple effect to buttons
        this.addRippleEffect();
        
        // Add keyboard shortcuts
        this.addKeyboardShortcuts();
    }
    
    start() {
        if (!this.isRunning) {
            this.isRunning = true;
            this.startTime = Date.now() - this.elapsedTime;
            this.intervalId = setInterval(() => this.updateTime(), 10);
            
            // Update button states
            this.startBtn.disabled = true;
            this.stopBtn.disabled = false;
            this.lapBtn.disabled = false;
            
            // Add running animation
            this.addRunningAnimation();
            
                    // Show notification
        this.showNotification('Stopwatch started! 🚀', 'success');
        }
    }
    
    stop() {
        if (this.isRunning) {
            this.isRunning = false;
            clearInterval(this.intervalId);
            this.elapsedTime = Date.now() - this.startTime;
            
            // Update button states
            this.startBtn.disabled = false;
            this.stopBtn.disabled = true;
            this.lapBtn.disabled = true;
            
            // Remove running animation
            this.removeRunningAnimation();
            
                    // Show notification
        this.showNotification('Stopwatch stopped! ⏸️', 'info');
        }
    }
    
    reset() {
        this.stop();
        this.elapsedTime = 0;
        this.lapTimes = [];
        this.lastLapTime = 0;
        this.updateDisplay();
        this.clearLapList();
        
        // Show notification
        this.showNotification('Stopwatch reset! 🔄', 'info');
    }
    
    lap() {
        if (this.isRunning) {
            const currentTime = Date.now() - this.startTime;
            const lapTime = currentTime - this.lastLapTime;
            this.lastLapTime = currentTime;
            
            this.lapTimes.push({
                totalTime: currentTime,
                lapTime: lapTime,
                timestamp: new Date()
            });
            
            this.addLapItem(this.lapTimes.length, this.formatTime(currentTime), this.formatTime(lapTime));
            
                    // Show notification
        this.showNotification(`Lap ${this.lapTimes.length} recorded! 🏁`, 'success');
        }
    }
    
    updateTime() {
        this.elapsedTime = Date.now() - this.startTime;
        this.updateDisplay();
    }
    
    updateDisplay() {
        const time = this.elapsedTime;
        const hours = Math.floor(time / (1000 * 60 * 60));
        const minutes = Math.floor((time % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((time % (1000 * 60)) / 1000);
        const milliseconds = Math.floor((time % 1000) / 10);
        
        this.hoursElement.textContent = hours.toString().padStart(2, '0');
        this.minutesElement.textContent = minutes.toString().padStart(2, '0');
        this.secondsElement.textContent = seconds.toString().padStart(2, '0');
        this.millisecondsElement.textContent = milliseconds.toString().padStart(2, '0');
    }
    
    formatTime(time) {
        const hours = Math.floor(time / (1000 * 60 * 60));
        const minutes = Math.floor((time % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((time % (1000 * 60)) / 1000);
        const milliseconds = Math.floor((time % 1000) / 10);
        
        if (hours > 0) {
            return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}.${milliseconds.toString().padStart(2, '0')}`;
        } else {
            return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}.${milliseconds.toString().padStart(2, '0')}`;
        }
    }
    
    addLapItem(lapNumber, totalTime, lapTime) {
        // Remove placeholder if it exists
        const placeholder = this.lapList.querySelector('.lap-placeholder');
        if (placeholder) {
            placeholder.remove();
        }
        
        const lapItem = document.createElement('div');
        lapItem.className = 'lap-item';
        
        // Calculate lap difference
        let differenceText = '';
        let differenceClass = '';
        
        if (this.lapTimes.length > 1) {
            const previousLap = this.lapTimes[this.lapTimes.length - 2];
            const difference = lapTime - previousLap.lapTime;
            
            if (difference > 0) {
                differenceText = `+${this.formatTime(difference)}`;
                differenceClass = 'negative';
            } else {
                differenceText = `-${this.formatTime(Math.abs(difference))}`;
                differenceClass = 'positive';
            }
        }
        
        lapItem.innerHTML = `
            <div class="lap-number">${lapNumber}</div>
            <div class="lap-time">${totalTime}</div>
            <div class="lap-difference ${differenceClass}">${differenceText}</div>
        `;
        
        // Add to the beginning of the list
        this.lapList.insertBefore(lapItem, this.lapList.firstChild);
        
        // Limit to 20 lap times
        if (this.lapTimes.length > 20) {
            this.lapList.removeChild(this.lapList.lastChild);
        }
    }
    
    clearLapList() {
        this.lapList.innerHTML = `
            <div class="lap-placeholder">
                <p>No lap times recorded yet</p>
                <p>Start the stopwatch and click Lap to record times</p>
            </div>
        `;
    }
    
    addRunningAnimation() {
        document.body.classList.add('stopwatch-running');
        this.startBtn.classList.add('running');
    }
    
    removeRunningAnimation() {
        document.body.classList.remove('stopwatch-running');
        this.startBtn.classList.remove('running');
    }
    
    addRippleEffect() {
        const buttons = document.querySelectorAll('.btn');
        
        buttons.forEach(button => {
            button.addEventListener('click', function(e) {
                const ripple = document.createElement('span');
                const rect = this.getBoundingClientRect();
                const size = Math.max(rect.width, rect.height);
                const x = e.clientX - rect.left - size / 2;
                const y = e.clientY - rect.top - size / 2;
                
                ripple.style.cssText = `
                    position: absolute;
                    width: ${size}px;
                    height: ${size}px;
                    left: ${x}px;
                    top: ${y}px;
                    background: rgba(255, 255, 255, 0.4);
                    border-radius: 50%;
                    transform: scale(0);
                    animation: ripple 0.6s ease-out;
                    pointer-events: none;
                `;
                
                this.style.position = 'relative';
                this.style.overflow = 'hidden';
                this.appendChild(ripple);
                
                setTimeout(() => ripple.remove(), 600);
            });
        });
    }
    
    addKeyboardShortcuts() {
        document.addEventListener('keydown', (e) => {
            switch(e.code) {
                case 'Space':
                    e.preventDefault();
                    if (this.isRunning) {
                        this.stop();
                    } else {
                        this.start();
                    }
                    break;
                case 'KeyL':
                    if (this.isRunning) {
                        this.lap();
                    }
                    break;
                case 'KeyR':
                    this.reset();
                    break;
                case 'Escape':
                    if (this.isRunning) {
                        this.stop();
                    }
                    break;
            }
        });
    }
    
    showNotification(message, type = 'info') {
        // Remove existing notifications
        const existingNotification = document.querySelector('.notification');
        if (existingNotification) {
            existingNotification.remove();
        }
        
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <span class="notification-message">${message}</span>
                <button class="notification-close">&times;</button>
            </div>
        `;
        
        // Add styles
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 8px;
            box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
            z-index: 10000;
            transform: translateX(100%);
            transition: transform 0.3s ease;
            max-width: 300px;
            font-family: inherit;
        `;
        
        // Add to page
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        // Close button functionality
        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.addEventListener('click', () => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => notification.remove(), 300);
        });
        
        // Auto remove after 3 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.style.transform = 'translateX(100%)';
                setTimeout(() => notification.remove(), 300);
            }
        }, 3000);
    }
}

// Add ripple animation CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        0% {
            transform: scale(0);
            opacity: 1;
        }
        100% {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    .stopwatch-running .time-value {
        animation: pulse 1s ease-in-out infinite;
    }
    
    .btn.running {
        animation: pulse 1s ease-in-out infinite;
    }
    
    .notification-close {
        background: none;
        border: none;
        color: white;
        font-size: 1.2rem;
        cursor: pointer;
        margin-left: 1rem;
        padding: 0;
        line-height: 1;
    }
    
    .notification-close:hover {
        opacity: 0.8;
    }
    
    .notification-content {
        display: flex;
        align-items: center;
        justify-content: space-between;
    }
`;
document.head.appendChild(style);

// Initialize stopwatch when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const stopwatch = new Stopwatch();
    
    // Add entrance animation
    const stopwatchCard = document.querySelector('.stopwatch-card');
    stopwatchCard.style.opacity = '0';
    stopwatchCard.style.transform = 'translateY(30px)';
    
    setTimeout(() => {
        stopwatchCard.style.transition = 'all 0.8s ease';
        stopwatchCard.style.opacity = '1';
        stopwatchCard.style.transform = 'translateY(0)';
    }, 100);
    
    // Add keyboard instructions
    const instructions = document.createElement('div');
    instructions.style.cssText = `
        position: fixed;
        bottom: 20px;
        left: 50%;
        transform: translateX(-50%);
        background: rgba(0, 0, 0, 0.7);
        color: white;
        padding: 0.5rem 1rem;
        border-radius: 20px;
        font-size: 0.9rem;
        font-family: inherit;
    `;
    instructions.innerHTML = 'Space: Start/Stop | L: Lap | R: Reset | Esc: Stop';
    document.body.appendChild(instructions);
    
    // Hide instructions after 5 seconds
    setTimeout(() => {
        instructions.style.opacity = '0';
        instructions.style.transition = 'opacity 0.5s ease';
        setTimeout(() => instructions.remove(), 500);
    }, 5000);
});

// Add performance optimization
let lastTime = 0;
function throttle(func, limit) {
    return function() {
        const now = Date.now();
        if (now - lastTime >= limit) {
            func.apply(this, arguments);
            lastTime = now;
        }
    }
}

// Optimize scroll events
const throttledScrollHandler = throttle(() => {
    // Any scroll-based functionality can go here
}, 16); // 60fps

window.addEventListener('scroll', throttledScrollHandler);
