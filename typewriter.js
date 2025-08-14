/**
 * Typewriter effect for BIOS screen
 * This script adds a typewriter effect to make text appear character by character
 */

// Function to create typewriter effect
function typewriterEffect(element, text, speed = 50, callback = null) {
    let i = 0;
    element.textContent = '';
    
    // Clear any existing interval
    if (element._typingInterval) {
        clearInterval(element._typingInterval);
    }
    
    // Set new interval for typing effect
    element._typingInterval = setInterval(() => {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
        } else {
            clearInterval(element._typingInterval);
            if (callback && typeof callback === 'function') {
                callback();
            }
        }
    }, speed);
}

// Make initBiosScreen available globally before Alpine loads
window.initBiosScreen = function() {
    return {
        biosVersion: '',
        copyright: '',
        biosRelease: '',
        batteryPack: '',
        memoryTest: '',
        usbStatus: '',
        universe: '',
        bootPrompt: '',
        showCursor: false,
        isInitialized: false,
        transitionStarted: false,
        
        // Handle key press events
        handleKeydown(event) {
            // Only proceed if boot sequence is complete and transition hasn't started
            if (window.biosState && window.biosState.bootSequenceCompleted && !this.transitionStarted) {
                // Check if it's the Enter key
                if (event.key === 'Enter') {
                    console.log('Enter key pressed, transitioning to login');
                    this.transitionToLogin();
                }
            }
        },
        
        // Handle transition to login page
        transitionToLogin() {
            // Prevent multiple transitions
            if (this.transitionStarted) {
                console.log('Transition already in progress, ignoring duplicate call');
                return;
            }
            
            this.transitionStarted = true;
            console.log('Alpine.js: Transitioning to login page');
            
            // Add transition effect to BIOS screen
            const biosScreenElement = document.querySelector('.bios-screen');
            if (biosScreenElement) {
                biosScreenElement.style.transition = 'opacity 0.5s ease-out';
                biosScreenElement.style.opacity = '0';
            }
            
            // After transition completes, change hash to show login screen
            setTimeout(() => {
                window.location.hash = 'login';
                this.transitionStarted = false; // Reset for future transitions
            }, 500);
        },
        
        // Initialize the BIOS screen with typewriter effect
        init() {
            const self = this;
            const elements = [
                { prop: 'biosVersion', text: 'LOVE 01', speed: 80 },
                { prop: 'copyright', text: 'Copyright (c) 2025, 2026 All Rights Reserved', speed: 40 },
                { prop: 'biosRelease', text: 'BIOS Version: 20250901 Release 1', speed: 40 },
                { prop: 'batteryPack', text: 'Battery Pack: 99% OK', speed: 60 },
                { prop: 'memoryTest', text: 'Memory Test: 16384K OK', speed: 60 },
                { prop: 'usbStatus', text: 'Initializing USB Controllers ... Done', speed: 60 },
                { prop: 'universe', text: 'Imagine a world where people get fairytale endings, where everyone has a happy ending, and where the world is a better place than it was before.', speed: 30 },
                { prop: 'bootPrompt', text: 'Press Any Key to boot system', speed: 50 }
            ];
            
            // Start the typewriter sequence
            let index = 0;
            
            function typeNextElement() {
                if (index < elements.length) {
                    const el = elements[index];
                    const element = document.querySelector(`[data-typewriter="${el.prop}"]`);
                    
                    if (element) {
                        typewriterEffect(element, el.text, el.speed, () => {
                            index++;
                            setTimeout(typeNextElement, 300); // Delay between elements
                        });
                    } else {
                        index++;
                        typeNextElement();
                    }
                } else {
                    // All elements typed, show cursor
                    self.showCursor = true;
                    self.isInitialized = true;
                    
                    // Start cursor blinking
                    setInterval(() => {
                        if (self.isInitialized) {
                            self.showCursor = !self.showCursor;
                        }
                    }, 500);
                }
            }
            
            // Start typing after a short delay
            setTimeout(typeNextElement, 500);
        }
    };
};