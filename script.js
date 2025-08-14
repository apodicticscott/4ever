// Create a global variable to track the state
window.biosState = {
    bootSequenceStarted: false,
    bootSequenceCompleted: false
};

document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM content loaded, initializing BIOS screen...');
    
    // Update the boot prompt with typewriter effect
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
    
    // First keydown event - starts the boot sequence
    // Use capture phase to ensure we catch the event early
    document.addEventListener('keydown', function startBootSequence(event) {
        console.log('First key event handler');
        // Get the BIOS screen Alpine.js data
        const biosScreenElement = document.querySelector('.bios-screen');
        
        // Check if Alpine.js is initialized
        if (!biosScreenElement || !biosScreenElement.__x) {
            console.log('Alpine.js not initialized yet');
            return;
        }
        
        const biosScreen = biosScreenElement.__x;
        
        // Check if $data exists
        if (!biosScreen.$data) {
            console.log('Alpine.js $data not available');
            return;
        }
        
        // Only proceed if initialization is complete
        if (!biosScreen.$data.isInitialized) return;
        
        // If boot sequence already started, ignore this keypress
        if (window.biosState.bootSequenceStarted) return;
        
        // Get the boot prompt element
        const bootPromptElement = document.querySelector('[data-typewriter="bootPrompt"]');
        
        // Set flag to prevent multiple boot sequences
        window.biosState.bootSequenceStarted = true;
        
        // Add booting class to body for animation
        document.body.classList.add('booting');
        
        // Hide cursor during boot sequence
        if (biosScreen && biosScreen.$data) {
            biosScreen.$data.showCursor = false;
        }
        
        // Boot sequence with typewriter effects
        typewriterEffect(bootPromptElement, 'System booting...', 40, () => {
            setTimeout(() => {
                typewriterEffect(bootPromptElement, 'Loading OS...', 40, () => {
                    setTimeout(() => {
                        typewriterEffect(bootPromptElement, 'Welcome to the future', 40, () => {
                            // Remove booting class after boot sequence completes
                                setTimeout(() => {
                                    document.body.classList.remove('booting');
                                    window.biosState.bootSequenceCompleted = true;
                                    
                                    // Remove this event listener after boot sequence completes
                                    document.removeEventListener('keydown', startBootSequence);
                                    
                                    // Focus the BIOS screen element to enable Alpine.js @keydown handling
                                    const biosScreenElement = document.querySelector('.bios-screen');
                                    if (biosScreenElement) {
                                        console.log('Focusing BIOS screen for Alpine.js key handling');
                                        biosScreenElement.focus();
                                        
                                        // Add a cursor pointer to indicate it's clickable
                                        biosScreenElement.style.cursor = 'pointer';
                                    }
                                    
                                    // Add a clickable button for mobile/touch devices
                                    const continueButton = document.createElement('button');
                                    continueButton.textContent = 'Continue';
                                    continueButton.style.position = 'absolute';
                                    continueButton.style.bottom = '20px';
                                    continueButton.style.right = '20px';
                                    continueButton.style.padding = '10px 20px';
                                    continueButton.style.background = '#333';
                                    continueButton.style.color = '#fff';
                                    continueButton.style.border = '1px solid #666';
                                    continueButton.style.cursor = 'pointer';
                                    continueButton.style.zIndex = '100';
                                    continueButton.addEventListener('click', function() {
                                        // Get the Alpine.js component instance
                                        const biosScreenElement = document.querySelector('.bios-screen');
                                        if (biosScreenElement && biosScreenElement.__x) {
                                            const alpineComponent = biosScreenElement.__x.getUnobservedData();
                                            if (window.biosState.bootSequenceCompleted && !alpineComponent.transitionStarted) {
                                                alpineComponent.transitionToLogin();
                                            }
                                        }
                                    });
                                    document.body.appendChild(continueButton);
                                
                                // Show the boot prompt again
                                typewriterEffect(bootPromptElement, 'Press Any Key to continue...', 40, () => {
                                    // Show cursor after typing
                                    if (biosScreen && biosScreen.$data) {
                                        biosScreen.$data.showCursor = true;
                                    }
                                    
                                    // Set a timeout to automatically transition after 3 seconds as a fallback
                                    setTimeout(() => {
                                        const biosScreenElement = document.querySelector('.bios-screen');
                                        if (biosScreenElement && biosScreenElement.__x) {
                                            const alpineComponent = biosScreenElement.__x.getUnobservedData();
                                            if (window.biosState.bootSequenceCompleted && !alpineComponent.transitionStarted) {
                                                console.log('Auto-transitioning to login page after timeout');
                                                alpineComponent.transitionToLogin();
                                            }
                                        }
                                    }, 3000);
                                    
                                    // Focus the BIOS screen again to ensure it captures keypresses
                                    if (biosScreenElement) {
                                        biosScreenElement.focus();
                                    }
                                });
                            }, 1000);
                        });
                    }, 1000);
                });
            }, 1000);
        });
    });
});